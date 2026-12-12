# Shared by each app's categories. Every app keeps its own table.
#
# group and icon are optional, set in Admin: a section heading for the app's
# Categories screen, and a picture (uploaded or a link). opens_count and
# trending_score come from the apps: docs/apps/POPULARITY_API.md
module AppCategory
  extend ActiveSupport::Concern

  ICON_TYPES = %w[image/jpeg image/png image/webp].freeze
  MAX_ICON_SIZE = 2.megabytes
  TRENDING_BADGES = 5 # this many categories get "trending": true

  included do
    has_many :content_events, as: :item, dependent: :delete_all

    # Hindi names have no English letters for a slug, so they get a short code.
    before_validation do
      self.slug = (slug.presence || name).to_s.parameterize.presence || ("category-#{SecureRandom.hex(3)}" if name.present?)
    end

    normalizes :group, with: ->(text) { text.squish.presence }
    normalizes :icon_url, with: ->(url) { url.strip.presence }

    validates :name, presence: true
    validates :slug, presence: true, uniqueness: true
    validates :group, length: { maximum: 60 }
    validates :icon_url, format: { with: %r{\Ahttps?://\S+\z}, message: "must start with http:// or https://" }, allow_nil: true
    validate :icon_file_valid

    before_save :store_icon
    after_destroy :retire_icon
    after_commit -> { delete_icons(@old_icons) }
    after_rollback -> { delete_icons(@new_icons) }

    scope :active, -> { where(active: true) }
    scope :ordered, -> { order(:display_order, :name) }
  end

  class_methods do
    def ransackable_attributes(auth_object = nil) = %w[id name slug group active display_order opens_count created_at]

    def ransackable_associations(auth_object = nil) = []

    # Groups already in use, for the admin form's suggestions.
    def groups = where.not(group: nil).distinct.order(:group).pluck(:group)
  end

  # A picture waiting to be uploaded when the category is saved.
  attr_reader :icon

  def icon=(file)
    @icon = file if file.respond_to?(:path)
  end

  private

  def icon_type
    @icon_type ||= File.open(icon.path, "rb") { |f| Marcel::MimeType.for(f) }
  end

  def icon_file_valid
    return unless icon

    errors.add(:icon, "must be a JPG, PNG or WebP") unless ICON_TYPES.include?(icon_type)
    errors.add(:icon, "must be smaller than 2 MB") if File.size(icon.path) > MAX_ICON_SIZE
  end

  def store_icon
    if icon
      stored = ImageStorage.upload(path: icon.path, content_type: icon_type, folder: "#{self.class.table_name}_icons")
      retire_icon
      (@new_icons ||= []) << [stored.provider, stored.file_id]
      self.icon_url, self.icon_file_id, self.icon_provider = stored.url, stored.file_id, stored.provider
      @icon = nil
    elsif icon_url_changed? && icon_file_id.present? && !icon_file_id_changed?
      retire_icon # the upload was replaced by a link (or removed)
      self.icon_file_id = self.icon_provider = nil
    end
  rescue ImageStorage::Error => e
    errors.add(:icon, "couldn't be uploaded. #{e.message}")
    throw :abort
  end

  # Deleted only once the change is saved, so a failed save keeps its picture.
  def retire_icon
    file_id, provider = icon_file_id_in_database, icon_provider_in_database
    (@old_icons ||= []) << [provider, file_id] if file_id.present?
  end

  def delete_icons(icons)
    (icons || []).uniq.each { |provider, file_id| ImageStorage.delete(provider: provider, file_id: file_id) }
    @old_icons = @new_icons = nil
  end
end
