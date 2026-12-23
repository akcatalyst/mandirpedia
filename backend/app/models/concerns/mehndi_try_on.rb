# AR try-on for Mehndi designs (only Mehndi::Design includes this).
#
#   overlay_url    transparent PNG or WebP of just the design, laid over the camera
#   placement      where on the body it goes (PLACEMENTS)
#   overlay_meta   optional fine-tuning: scale, offset_x, offset_y, rotation
#
# image_url stays the normal picture shown in lists; the overlay is only used by
# the camera screen. A design is "try-on ready" when it has both overlay_url
# and placement. Uploads go through ImageStorage like the main image and are
# deleted from storage the same way (see AppItem#delete_images).
module MehndiTryOn
  extend ActiveSupport::Concern

  # Hands first, then feet. The app picks its tracking (hand or foot) from this.
  PLACEMENTS = {
    "full_palm" => "Full palm",
    "half_palm" => "Half palm",
    "back_hand" => "Back of hand",
    "wrist" => "Wrist",
    "finger" => "Fingers",
    "bridal_full" => "Bridal full hand",
    "foot_top" => "Top of foot",
    "ankle" => "Ankle",
    "toe" => "Toes"
  }.freeze
  FOOT_PLACEMENTS = %w[foot_top ankle toe].freeze
  OVERLAY_TYPES = %w[image/png image/webp].freeze
  OVERLAY_FOLDER = "mehndi_overlays".freeze

  # Admin fine-tuning, kept in overlay_meta. Offsets are a share of the hand or
  # foot size (0.1 = a tenth of it), rotation is in degrees.
  META_LIMITS = {
    "scale" => 0.2..3.0,
    "offset_x" => -1.0..1.0,
    "offset_y" => -1.0..1.0,
    "rotation" => -180.0..180.0
  }.freeze

  included do
    store_accessor :overlay_meta, :scale, :offset_x, :offset_y, :rotation, prefix: :overlay

    normalizes :overlay_url, with: ->(url) { url.strip.presence }
    normalizes :placement, with: ->(value) { value.strip.presence }

    validates :overlay_url, format: { with: %r{\Ahttps?://\S+\z}, message: "must start with http:// or https://" }, allow_nil: true
    validates :placement, inclusion: { in: PLACEMENTS.keys, message: "is not a known placement" }, allow_nil: true
    validate :overlay_valid
    validate :overlay_meta_valid

    before_validation :clean_overlay_meta
    before_save :store_overlay
    after_destroy :retire_stored_overlay

    scope :try_on_ready, -> { where.not(overlay_url: nil).where.not(placement: nil) }
  end

  class_methods do
    def placement_options = PLACEMENTS.map { |key, label| [label, key] }
  end

  # A file waiting to be uploaded when the design is saved.
  attr_reader :overlay

  # Admin checkbox: take the try-on image away.
  attr_accessor :remove_overlay

  def overlay=(file)
    @overlay = file if file.respond_to?(:path)
  end

  def try_on_ready? = overlay_url.present? && placement.present?

  def foot_placement? = FOOT_PLACEMENTS.include?(placement)

  # What the API sends, or nil when the design can't be tried on.
  def try_on_json
    return unless try_on_ready?

    {
      overlay_url: overlay_url,
      placement: placement,
      body_part: foot_placement? ? "foot" : "hand",
      meta: META_LIMITS.keys.to_h { |key| [key, overlay_meta[key]] }.compact
    }
  end

  private

  def overlay_valid
    if overlay
      type = File.open(overlay.path, "rb") { |file| Marcel::MimeType.for(file) }
      if !OVERLAY_TYPES.include?(type)
        errors.add(:overlay, "must be a PNG or WebP with a transparent background")
      elsif !ImageAlpha.transparent?(overlay.path)
        errors.add(:overlay, "has no transparent background. Remove the background and save it as PNG or WebP")
      end
      errors.add(:overlay, "must be smaller than 5 MB") if File.size(overlay.path) > AppItem::MAX_IMAGE_SIZE
    end
    errors.add(:placement, "is needed for the try-on image") if (overlay || overlay_url.present?) && placement.blank? && !removing_overlay?
  end

  def overlay_meta_valid
    META_LIMITS.each do |key, range|
      value = overlay_meta[key]
      next if value.nil?

      errors.add(:"overlay_#{key}", "must be between #{range.min} and #{range.max}") unless value.is_a?(Numeric) && range.cover?(value)
    end
  end

  # Form fields arrive as text: "" means not set, numbers become numbers.
  def clean_overlay_meta
    self.overlay_meta = (overlay_meta || {}).slice(*META_LIMITS.keys).filter_map do |key, value|
      value = value.to_s.strip
      next if value.empty?

      [key, Float(value, exception: false) || value]
    end.to_h
  end

  def removing_overlay? = ActiveModel::Type::Boolean.new.cast(remove_overlay)

  def store_overlay
    if removing_overlay? && overlay.nil?
      retire_stored_overlay
      self.overlay_url = self.overlay_file_id = self.overlay_provider = self.placement = nil
    elsif overlay
      stored = ImageStorage.upload(path: overlay.path, content_type: File.open(overlay.path, "rb") { |f| Marcel::MimeType.for(f) },
                                   folder: OVERLAY_FOLDER)
      retire_stored_overlay
      (@new_images ||= []) << [stored.provider, stored.file_id]
      assign_attributes(overlay_url: stored.url, overlay_file_id: stored.file_id, overlay_provider: stored.provider)
      @overlay = nil
    elsif overlay_url_changed? && overlay_file_id.present? && !overlay_file_id_changed?
      # The uploaded overlay was replaced by a link.
      retire_stored_overlay
      self.overlay_file_id = self.overlay_provider = nil
    end
  rescue ImageStorage::Error => e
    errors.add(:overlay, "couldn't be uploaded. #{e.message}")
    throw :abort
  end

  # Deleted from storage only once the change is saved (AppItem's after_commit).
  def retire_stored_overlay
    file_id, provider = overlay_file_id_in_database, overlay_provider_in_database
    (@old_images ||= []) << [provider, file_id] if file_id.present?
  end
end
