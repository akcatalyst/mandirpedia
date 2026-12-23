require "csv"
require "zip"

# Adds or updates items from an .xlsx or .csv file, with an optional ZIP of images.
# All or nothing: if any row has a problem, nothing is saved.
class ContentExcel::Import
  MAX_ROWS = 500
  MAX_FILE_SIZE = 5.megabytes
  MAX_ZIP_SIZE = 50.megabytes
  UPLOAD_THREADS = 8
  YES = %w[yes y true 1].freeze
  NO = %w[no n false 0].freeze

  class FileError < StandardError; end
  class RowError < StandardError; end

  Result = Struct.new(:created, :updated, :errors, keyword_init: true) do
    def success? = errors.empty?
  end

  def initialize(item_class, file:, zip: nil)
    @item_class = item_class
    @category_class = item_class.reflect_on_association(:category).klass
    @file = file
    @zip = zip
    @tempfiles = []
    @seen_ids = Set.new
    @with_images = []
  end

  def call
    @result = Result.new(created: 0, updated: 0, errors: [])
    rows = read_rows
    with_zip { import(rows) }
    @result
  rescue FileError => e
    @result.errors << e.message
    @result
  ensure
    @tempfiles.each(&:close!)
  end

  private

  def import(rows)
    @item_class.transaction do
      rows.each do |number, row|
        import_row(number, row)
      rescue RowError => e
        @result.errors << "Row #{number}: #{e.message}"
      end
      upload_images if @result.success?
      raise ActiveRecord::Rollback unless @result.success?
    end
  end

  # Only runs once every row is fine. If one upload fails, the rollback also
  # deletes the images already uploaded (see AppItem).
  def upload_images
    queue = Queue.new(@with_images)
    queue.close
    failed = false

    uploads = Array.new(UPLOAD_THREADS) do
      Thread.new do
        results = []
        until failed || (entry = queue.pop).nil?
          begin
            results << [*entry, entry.last.upload_image]
          rescue ImageStorage::Error => e
            failed = true
            results << [*entry, e]
          end
        end
        results
      end
    end.flat_map(&:value)

    uploads.each do |number, item, outcome|
      if outcome.is_a?(ImageStorage::Error)
        @result.errors << "Row #{number}: the image couldn't be uploaded. #{outcome.message}"
      else
        item.use_stored_image(outcome)
      end
    end
    uploads.each { |_, item, _| item.save! } if @result.success?
  end

  # --- Reading the file ---

  def read_rows
    check_size!(@file, MAX_FILE_SIZE, "The Excel file")
    table = read_table
    headers = (table.shift || []).map { |h| h.to_s.strip.downcase.tr(" ", "_") }
    check_headers!(headers)

    rows = table.each_with_index.filter_map do |cells, index|
      values = cells.map { |cell| text(cell) }
      next if values.all?(&:blank?)

      [index + 2, headers.zip(values).to_h.except("")]
    end
    raise FileError, "The file has no rows to import." if rows.empty?
    raise FileError, "Import up to #{MAX_ROWS} rows at a time. This file has #{rows.size}." if rows.size > MAX_ROWS

    rows
  end

  def read_table
    case File.extname(@file.original_filename.to_s).downcase
    when ".xlsx" then read_xlsx
    when ".csv" then read_csv
    else raise FileError, "Please choose an .xlsx or .csv file."
    end
  end

  def read_xlsx
    book = Roo::Excelx.new(@file.path, disable_html_wrapper: true)
    sheet = book.sheet(0)
    last = sheet.last_row
    return [] unless last
    raise FileError, "The sheet is too long. Delete the empty rows at the bottom." if last > 5_000

    (1..last).map { |n| sheet.row(n) }
  rescue Zip::Error, Nokogiri::SyntaxError, ArgumentError, TypeError, NoMethodError, Errno::ENOENT => e
    Rails.logger.warn("[ContentExcel] could not read xlsx: #{e.class}: #{e.message}")
    raise FileError, "This Excel file couldn't be opened. Save it again as .xlsx and retry."
  ensure
    book&.close
  end

  def read_csv
    data = File.read(@file.path, encoding: "bom|utf-8")
    raise FileError, "Save the CSV as \"CSV UTF-8\", or use .xlsx." unless data.valid_encoding?

    CSV.parse(data)
  rescue CSV::MalformedCSVError
    raise FileError, "This CSV file couldn't be read. Try saving it as .xlsx."
  end

  def check_headers!(headers)
    allowed = ContentExcel.columns(@item_class)
    named = headers.reject(&:blank?)
    unknown = named - allowed
    raise FileError, "Unknown columns: #{unknown.join(', ')}. Use: #{allowed.join(', ')}." if unknown.any?
    raise FileError, "The first row must have a \"title\" column." unless named.include?("title")
    raise FileError, "Some columns appear twice." if named.uniq.size != named.size
  end

  # Excel stores 5 as 5.0
  def text(cell)
    cell = cell.to_i if cell.is_a?(Float) && cell.finite? && cell == cell.to_i
    cell.to_s.scrub("").delete("\0").strip
  end

  def check_size!(file, max, label)
    raise FileError, "#{label} must be smaller than #{max / 1.megabyte} MB." if file.size > max
  end

  # --- Saving one row ---

  def import_row(number, row)
    item = find_or_build(row)
    adding = item.new_record?

    %w[title prompt ai_tool description].each { |c| item[c] = row[c].presence if row.key?(c) && item.has_attribute?(c) }
    item.tags_text = row["tags"] if row.key?("tags")
    item.category = category_for(row["category"]) if row.key?("category")
    item.published = yes_no(row, "published") unless row["published"].blank?
    item.featured = yes_no(row, "featured") unless row["featured"].blank?
    item.display_order = whole_number(row["display_order"]) unless row["display_order"].blank?
    reject_duplicate!(item) if adding
    set_image(item, row["image"]) if row["image"].present?
    item.placement = row["placement"].presence&.downcase&.tr(" -", "__") if row.key?("placement") && row["placement"].present?
    set_overlay(item, row["try_on_image"]) if row["try_on_image"].present?

    item.upload_image_later = true
    raise RowError, item.errors.full_messages.to_sentence unless item.save

    @with_images << [number, item] if item.image

    adding ? @result.created += 1 : @result.updated += 1
  end

  def find_or_build(row)
    id = row["id"]
    return @item_class.new if id.blank?

    item = @item_class.find_by(uuid: id)
    raise RowError, "no item has the id \"#{id}\". Leave it blank to add a new one." unless item
    raise RowError, "this id is in the file more than once." unless @seen_ids.add?(item.id)

    item
  end

  # Stops a file imported twice from adding everything twice.
  def reject_duplicate!(item)
    return if item.title.blank?

    same = @item_class.where(category_id: item.category_id).where("LOWER(title) = LOWER(?)", item.title)
    return unless same.exists?

    raise RowError, "\"#{item.title}\" already exists in this category. Use another title, or add its id to update it."
  end

  def category_for(name)
    return if name.blank?

    @category_class.find_by("LOWER(name) = LOWER(?)", name) ||
      @category_class.find_by(slug: name.parameterize.presence) ||
      @category_class.create!(name: name)
  end

  def yes_no(row, column)
    value = row[column].downcase
    return true if YES.include?(value)
    return false if NO.include?(value)

    raise RowError, "#{column} must be yes or no, not \"#{row[column]}\"."
  end

  def whole_number(value)
    number = Integer(value, 10, exception: false)
    raise RowError, "display_order must be a whole number, not \"#{value}\"." unless number&.between?(-1_000_000, 1_000_000)

    number
  end

  # --- Images ---

  def set_image(item, value)
    return item.image = image_from_zip(value) unless value.match?(%r{\Ahttps?://}i)

    if value.match?(%r{://(drive|docs|photos)\.google\.com}i)
      raise RowError, "Google Drive and Photos links don't work as images. Put the image in the ZIP instead."
    end

    item.image_url = value
  end

  # Mehndi try-on image: uploaded when the row is saved (see MehndiTryOn).
  def set_overlay(item, value)
    return item.overlay = image_from_zip(value) unless value.match?(%r{\Ahttps?://}i)

    if value.match?(%r{://(drive|docs|photos)\.google\.com}i)
      raise RowError, "Google Drive and Photos links don't work as try-on images. Put the image in the ZIP instead."
    end

    item.overlay_url = value
  end

  def image_from_zip(name)
    raise RowError, "image \"#{name}\" needs a ZIP file with that image in it." unless @entries

    found = @entries[File.basename(name).downcase] || []
    raise RowError, "image \"#{name}\" is not in the ZIP file." if found.empty?
    raise RowError, "the ZIP has more than one image called \"#{name}\"." if found.size > 1

    uploaded_file(found.first, File.basename(name))
  end

  # Read with a hard limit: the size a ZIP claims can't be trusted.
  def uploaded_file(entry, name)
    data = entry.get_input_stream { |io| io.read(AppItem::MAX_IMAGE_SIZE + 1) }.to_s
    raise RowError, "image \"#{name}\" must be smaller than 5 MB." if data.bytesize > AppItem::MAX_IMAGE_SIZE

    file = Tempfile.new("import", binmode: true)
    @tempfiles << file
    file.write(data)
    file.rewind
    ActionDispatch::Http::UploadedFile.new(tempfile: file, filename: name, type: Marcel::MimeType.for(file))
  rescue Zip::Error, Zlib::Error
    raise RowError, "image \"#{name}\" in the ZIP is damaged."
  end

  def with_zip
    return yield unless @zip

    check_size!(@zip, MAX_ZIP_SIZE, "The ZIP file")
    zip = open_zip
    begin
      @entries = zip.select(&:file?).group_by do |entry|
        File.basename(entry.name.dup.force_encoding("UTF-8").scrub).downcase
      end
      @entries = @entries.transform_values { |list| list.reject { |e| e.name.b.start_with?("__MACOSX".b) } }
      yield
    ensure
      zip.close
    end
  end

  def open_zip
    Zip::File.open(@zip.path)
  rescue Zip::Error, Errno::ENOENT
    raise FileError, "The ZIP file couldn't be opened."
  end
end
