# Shared by Mehndi designs and AI prompts: image, category, publishing, search.
# Every app keeps its own table. The image is uploaded or an outside link.
module AppItem
  extend ActiveSupport::Concern

  IMAGE_TYPES = %w[image/jpeg image/png image/webp].freeze
  MAX_IMAGE_SIZE = 5.megabytes

  included do
    has_one_attached :image

    normalizes :image_url, with: ->(url) { url.strip.presence }

    validates :title, presence: true
    validates :image_url, format: { with: %r{\Ahttps?://\S+\z}, message: "must start with http:// or https://" }, allow_nil: true
    validate :image_present_and_valid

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
    # Text columns that `search` looks in, besides tags.
    def search_columns = %w[title description]

    def search(text)
      query = "%#{sanitize_sql_like(text.delete("\0").strip)}%"
      sql = (search_columns.map { |c| "#{table_name}.#{c}" } + ["#{table_name}.tags::text"]).map { |c| "#{c} ILIKE :q" }
      where(sql.join(" OR "), q: query)
    end

    def ransackable_attributes(auth_object = nil) = %w[id title category_id published featured created_at]

    def ransackable_associations(auth_object = nil) = []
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
    if image.attached?
      errors.add(:image, "must be a JPG, PNG or WebP") unless IMAGE_TYPES.include?(real_image_type)
      errors.add(:image, "must be smaller than 5 MB") if image.byte_size > MAX_IMAGE_SIZE
    elsif image_url.blank?
      errors.add(:image, "is needed: upload one or add an image link")
    end
  end

  # A new upload is checked by its bytes, so renaming a file to .png doesn't pass.
  def real_image_type
    path = attachment_changes["image"]&.attachable.try(:path)
    path ? File.open(path, "rb") { |file| Marcel::MimeType.for(file) } : image.content_type
  end
end
