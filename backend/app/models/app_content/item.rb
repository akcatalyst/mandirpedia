# One Mehndi design or one AI prompt. The image is either uploaded or an outside link.
class AppContent::Item < ApplicationRecord
  self.table_name = "app_content_items"

  IMAGE_TYPES = %w[image/jpeg image/png image/webp].freeze
  MAX_IMAGE_SIZE = 5.megabytes

  enum :app_name, AppSource::APPS, validate: true

  belongs_to :category, class_name: "AppContent::Category", optional: true
  has_one_attached :image

  normalizes :image_url, with: ->(url) { url.strip.presence }

  validates :title, presence: true
  validates :prompt, presence: true, if: :prompt_ai?
  validates :image_url, format: { with: %r{\Ahttps?://\S+\z}, message: "must start with http:// or https://" }, allow_nil: true
  validate :image_present_and_valid
  validate :category_in_same_app

  scope :published, -> { where(published: true) }
  scope :hidden, -> { where(published: false) }
  scope :featured, -> { where(featured: true) }
  scope :ordered, -> { order(:display_order, id: :desc) }
  # A published item in a hidden category is hidden too.
  scope :visible, -> {
    published.left_joins(:category).where("app_content_categories.id IS NULL OR app_content_categories.active")
  }

  def self.search(text)
    query = "%#{sanitize_sql_like(text.delete("\0").strip)}%"
    where("app_content_items.title ILIKE :q OR app_content_items.description ILIKE :q " \
          "OR app_content_items.prompt ILIKE :q OR app_content_items.tags::text ILIKE :q", q: query)
  end

  def self.ransackable_attributes(auth_object = nil)
    %w[id title category_id ai_tool published featured created_at]
  end

  def self.ransackable_associations(auth_object = nil) = []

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

  def category_in_same_app
    errors.add(:category, "belongs to another app") if category && category.app_name != app_name
  end
end
