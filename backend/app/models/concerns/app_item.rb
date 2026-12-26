# Shared by Mehndi designs, AI prompts and wallpapers: image, category, publishing, search.
# Every app keeps its own table. image_url is an uploaded image (kept by
# ImageStorage) or an outside link.
module AppItem
  extend ActiveSupport::Concern

  IMAGE_TYPES = %w[image/jpeg image/png image/webp].freeze
  MAX_IMAGE_SIZE = 5.megabytes

  include AppItemPopularity

  included do
    normalizes :image_url, with: ->(url) { url.strip.presence }

    validates :title, presence: true
    validates :image_url, format: { with: %r{\Ahttps?://\S+\z}, message: "must start with http:// or https://" }, allow_nil: true
    validate :image_present_and_valid

    before_save :store_image
    after_destroy :retire_stored_image
    after_commit -> { delete_images(@old_images) }
    after_rollback -> { delete_images(@new_images) }

    scope :published, -> { where(published: true) }
    scope :hidden, -> { where(published: false) }
    scope :featured, -> { where(featured: true) }
    scope :ordered, -> { order(:display_order, id: :desc) }
    # A published item in a hidden category is hidden too.
    scope :visible, -> {
      category = reflect_on_association(:category).klass.arel_table
      published.left_joins(:category).where(category[:id].eq(nil).or(category[:active].eq(true)))
    }
  end

  class_methods do
    def max_image_size = MAX_IMAGE_SIZE

    # Text columns that `search` looks in, besides tags.
    def search_columns = %w[title description]

    def search(text)
      query = "%#{sanitize_sql_like(text.delete("\0").strip)}%"
      sql = (search_columns.map { |c| "#{table_name}.#{c}" } + ["#{table_name}.tags::text"]).map { |c| "#{c} ILIKE :q" }
      where(sql.join(" OR "), q: query)
    end

    def ransackable_attributes(auth_object = nil)
      %w[id title category_id published featured created_at views_count uses_count shares_count likes_count trending_score]
    end

    def ransackable_associations(auth_object = nil) = []
  end

  # A file waiting to be uploaded when the item is saved.
  attr_reader :image

  # The Excel import uploads many images at once, after checking every row.
  attr_accessor :upload_image_later

  def image=(file)
    @image = file if file.respond_to?(:path)
  end

  # Safe to run in a thread: it doesn't use the database.
  def upload_image
    ImageStorage.upload(path: image.path, content_type: image_type, folder: self.class.table_name)
  end

  def use_stored_image(stored)
    retire_stored_image
    (@new_images ||= []) << [stored.provider, stored.file_id]
    assign_attributes(image_url: stored.url, image_file_id: stored.file_id, image_provider: stored.provider)
    @image = nil
  end

  def thumbnail_url
    ImageStorage.thumbnail_url(provider: image_provider, url: image_url)
  end

  # Admin form: "bridal, full hand" ↔ ["bridal", "full hand"]
  def tags_text
    tags.join(", ")
  end

  def tags_text=(value)
    self.tags = value.to_s.split(",").map(&:strip).reject(&:blank?).uniq
  end

  private

  def image_present_and_valid
    if image
      errors.add(:image, "must be a JPG, PNG or WebP") unless IMAGE_TYPES.include?(image_type)
      errors.add(:image, "must be smaller than #{self.class.max_image_size / 1.megabyte} MB") if File.size(image.path) > self.class.max_image_size
    elsif image_url.blank?
      errors.add(:image, "is needed: upload one or add an image link")
    end
  end

  # Checked by the file's bytes, so renaming a file to .png doesn't pass.
  def image_type
    File.open(image.path, "rb") { |file| Marcel::MimeType.for(file) }
  end

  def store_image
    if image
      use_stored_image(upload_image) unless upload_image_later
    elsif image_url_changed? && image_file_id.present? && !image_file_id_changed?
      # The uploaded image was replaced by a link.
      retire_stored_image
      self.image_file_id = self.image_provider = nil
    end
  rescue ImageStorage::Error => e
    errors.add(:image, "couldn't be uploaded. #{e.message}")
    throw :abort
  end

  # Deleted only once the change is saved, so a failed save keeps its image.
  def retire_stored_image
    file_id, provider = image_file_id_in_database, image_provider_in_database
    (@old_images ||= []) << [provider, file_id] if file_id.present?
  end

  def delete_images(images)
    (images || []).uniq.each { |provider, file_id| ImageStorage.delete(provider: provider, file_id: file_id) }
    @old_images = @new_images = nil
  end
end
