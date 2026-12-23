# Builds an .xlsx that can be edited and imported again.
class ContentExcel::Export
  def initialize(item_class, items)
    @item_class = item_class
    @items = items
  end

  def to_xlsx
    columns = ContentExcel.columns(@item_class)
    # escape_formulas: text starting with "=" must never run as a formula.
    package = Axlsx::Package.new
    package.workbook.escape_formulas = true
    bold = package.workbook.styles.add_style(b: true)

    # The import reads only this first sheet.
    package.workbook.add_worksheet(name: "Items") do |sheet|
      sheet.add_row(columns, style: bold)
      @items.each { |item| sheet.add_row(columns.map { |c| value(item, c) }, types: [:string] * columns.size) }
    end
    package.workbook.add_worksheet(name: "Help") do |sheet|
      sheet.add_row(["Column", "What to write"], style: bold)
      columns.each { |c| sheet.add_row([c, ContentExcel::HELP[c]]) }
    end
    package.to_stream.read
  end

  private

  def value(item, column)
    case column
    when "id" then item.uuid
    when "category" then item.category&.name
    when "image" then item.image_url
    when "try_on_image" then item.overlay_url
    when "tags" then item.tags_text
    when "published", "featured" then item[column] ? "yes" : "no"
    else item[column].to_s
    end
  end
end
