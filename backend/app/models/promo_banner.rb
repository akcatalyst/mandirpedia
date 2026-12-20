# A banner shown inside our apps that promotes one of our other apps.
# Admin → Promo Banners. Apps fetch them from GET /api/v1/promos.
# Guide: app/controllers/api/v1/promos/README.md
class PromoBanner < ApplicationRecord
  PLACEMENTS = {
    "top_strip" => "Top strip (1200×300)",
    "bottom_strip" => "Bottom strip (1200×300)",
    "full_screen" => "Full screen (1080×1920)",
    "list_card" => "Card inside a list (1080×1080)"
  }.freeze

  MEDIA = {
    "image/jpeg" => ["image", 2.megabytes],
    "image/png" => ["image", 2.megabytes],
    "image/webp" => ["image", 2.megabytes],
    "image/gif" => ["gif", 2.megabytes],
    "video/mp4" => ["video", 5.megabytes]
  }.freeze

  belongs_to :app
  has_many :promo_events, dependent: :delete_all

  enum :platform, { both: 0, android: 1, ios: 2 }, prefix: true
  enum :media_type, { image: 0, gif: 1, video: 2 }, prefix: :media
  # What a tap opens: the app's store page, or its WhatsApp Channel (Admin → Apps).
  enum :link_type, { store: 0, whatsapp_channel: 1 }, prefix: :opens

  normalizes :media_url, :poster_url, with: ->(url) { url.strip.presence }
  normalizes :name, :title_en, :title_hi, :body_en, :body_hi, :cta_en, :cta_hi, with: ->(text) { text.squish.presence }

  validates :name, presence: true, length: { maximum: 100 }
  validates :media_url, presence: { message: "is needed: upload a file or add a link" }, unless: :media
  validates :media_url, :poster_url, format: { with: %r{\Ahttps://\S+\z}, message: "must start with https://" }, allow_nil: true
  validates :title_en, :title_hi, :cta_en, :cta_hi, length: { maximum: 60 }
  validates :body_en, :body_hi, length: { maximum: 160 }
  validates :priority, :max_per_day, :min_gap_minutes, :min_app_opens,
            :hide_after_close_hours, :hide_after_click_hours, numericality: { only_integer: true, greater_than_or_equal_to: 0 }
  validates :max_total, numericality: { only_integer: true, greater_than: 0 }, allow_nil: true
  validate :placements_known
  validate :host_apps_known
  validate :dates_in_order
  validate :store_link_present
  validate :media_file_valid

  before_save :store_media
  after_commit -> { delete_files(@old_files) }
  after_rollback -> { delete_files(@new_files) }
  after_destroy -> { (@old_files ||= []) << [media_provider, media_file_id] if media_file_id.present? }

  # Switched on, inside its dates.
  scope :live, ->(now = Time.current) {
    where(active: true)
      .where("starts_at IS NULL OR starts_at <= ?", now)
      .where("ends_at IS NULL OR ends_at > ?", now)
  }

  # What one app may show: shown in this app (or every app), right platform, right placement.
  scope :for_app, ->(host_app_value, platform: nil, placement: nil) {
    scope = live.where("host_apps = '{}' OR ? = ANY(host_apps)", host_app_value)
    scope = scope.where(platform: [:both, platform]) if platform.in?(%w[android ios])
    scope = scope.where("? = ANY(placements)", placement) if placement.present?
    scope.order(priority: :desc, id: :desc)
  }

  def self.ransackable_attributes(auth_object = nil)
    %w[id name app_id active platform media_type link_type priority starts_at ends_at created_at]
  end

  def self.ransackable_associations(auth_object = nil) = %w[app]

  # ------------------------------------------------------------ upload

  # A file waiting to be uploaded when the banner is saved.
  attr_reader :media

  def media=(file)
    @media = file if file.respond_to?(:path)
  end

  # ------------------------------------------------------------ admin form helpers

  # host_apps holds AppSource numbers; the form works with names.
  def host_app_names
    host_apps.filter_map { |n| AppSource::APPS.key(n)&.to_s }
  end

  def host_app_names=(names)
    self.host_apps = Array(names).reject(&:blank?).filter_map { |name| AppSource::APPS[name.to_sym] }.uniq
  end

  def placements=(values)
    super(Array(values).reject(&:blank?).uniq)
  end

  # ------------------------------------------------------------ for the API

  def live?(now = Time.current)
    active? && (starts_at.nil? || starts_at <= now) && (ends_at.nil? || ends_at > now)
  end

  # Can be shown on this platform: the promoted app has a store link there
  # (or, for a WhatsApp Channel banner, the app has a channel link).
  def available_on?(platform)
    return app.whatsapp_channel_url.present? if opens_whatsapp_channel?

    case platform.to_s
    when "android" then app.android_url.present?
    when "ios" then app.ios_url.present?
    else true
    end
  end

  DEFAULT_CTA = {
    "store" => { "en" => "Install", "hi" => "इंस्टॉल करें" },
    "whatsapp_channel" => { "en" => "Join WhatsApp Channel", "hi" => "व्हाट्सऐप चैनल से जुड़ें" }
  }.freeze

  def cta(lang)
    text(:cta, lang) || DEFAULT_CTA.fetch(link_type).fetch(lang.to_s == "hi" ? "hi" : "en")
  end

  def text(field, lang)
    (lang.to_s == "hi" && self["#{field}_hi"].presence) || self["#{field}_en"].presence || self["#{field}_hi"]
  end

  # "com.mandirpedia" from the promoted app's Play Store link. None for a
  # WhatsApp Channel banner: it's for people who already have the app too,
  # so it isn't hidden from them (or from inside the app itself).
  def android_package
    return if opens_whatsapp_channel?

    URI.decode_www_form(URI(app.android_url.to_s).query.to_s).to_h["id"].presence
  rescue URI::InvalidURIError
    nil
  end

  # Store page for the tap, tagged so the install can be traced back to this banner.
  # Android: Play install referrer. iOS: App Store campaign token (totals only, in App Store Connect).
  # For a WhatsApp Channel banner, the channel link as it is.
  def store_url(platform, host_app_name)
    return app.whatsapp_channel_url.presence if opens_whatsapp_channel?

    if platform.to_s == "ios"
      add_query(app.ios_url, "ct" => "promo#{id}-#{host_app_name}".first(40))
    else
      referrer = "utm_source=akcatalyst&utm_medium=promo_banner&utm_campaign=promo_#{id}&utm_content=#{host_app_name}"
      add_query(app.android_url, "referrer" => referrer)
    end
  end

  # The URL with ?v=<last edit>, so phones never show a cached old picture after
  # the banner is changed in Admin (even when a new file has the same link).
  def versioned(url)
    url.present? ? add_query(url, "v" => updated_at.to_i.to_s) : url
  end

  private

  def add_query(url, params)
    return if url.blank?

    uri = URI(url)
    uri.query = URI.encode_www_form(URI.decode_www_form(uri.query.to_s) + params.to_a)
    uri.to_s
  rescue URI::InvalidURIError
    url
  end

  def placements_known
    errors.add(:placements, "pick at least one") if placements.empty?
    unknown = placements - PLACEMENTS.keys
    errors.add(:placements, "unknown: #{unknown.join(', ')}") if unknown.any?
  end

  def host_apps_known
    unknown = host_apps - AppSource::APPS.values
    errors.add(:host_apps, "unknown app numbers: #{unknown.join(', ')}") if unknown.any?
  end

  def dates_in_order
    errors.add(:ends_at, "must be after the start") if starts_at && ends_at && ends_at <= starts_at
  end

  def store_link_present
    return unless app

    if opens_whatsapp_channel?
      errors.add(:app, "has no WhatsApp Channel link (Admin → Apps)") if app.whatsapp_channel_url.blank?
    elsif platform_android? && app.android_url.blank?
      errors.add(:app, "has no Play Store link (Admin → Apps)")
    elsif platform_ios? && app.ios_url.blank?
      errors.add(:app, "has no App Store link (Admin → Apps)")
    elsif app.android_url.blank? && app.ios_url.blank?
      errors.add(:app, "has no store links (Admin → Apps)")
    end
  end

  # Checked by the file's bytes, so renaming a file doesn't get past it.
  def media_content_type
    @media_content_type ||= File.open(media.path, "rb") { |f| Marcel::MimeType.for(f) }
  end

  def media_file_valid
    return unless media

    kind, max = MEDIA[media_content_type]
    return errors.add(:media, "must be JPG, PNG, WebP, GIF or MP4") unless kind
    errors.add(:media, "must be smaller than #{max / 1.megabyte} MB") if File.size(media.path) > max
  end

  def store_media
    if media
      stored = ImageStorage.upload(path: media.path, content_type: media_content_type, folder: "promo_banners")
      retire_file
      (@new_files ||= []) << [stored.provider, stored.file_id]
      self.media_type = MEDIA[media_content_type].first
      self.media_url, self.media_file_id, self.media_provider = stored.url, stored.file_id, stored.provider
      self.poster_url = ImageStorage.video_poster_url(provider: stored.provider, url: stored.url) if media_video? && poster_url.blank?
      @media = nil
    elsif media_url_changed? && media_file_id.present? && !media_file_id_changed?
      retire_file # the upload was replaced by a link
      self.media_file_id = self.media_provider = nil
    end
  rescue ImageStorage::Error => e
    errors.add(:media, "couldn't be uploaded. #{e.message}")
    throw :abort
  end

  # Deleted only once the change is saved, so a failed save keeps its file.
  def retire_file
    (@old_files ||= []) << [media_provider_in_database, media_file_id_in_database] if media_file_id_in_database.present?
  end

  def delete_files(files)
    (files || []).uniq.each { |provider, file_id| ImageStorage.delete(provider: provider, file_id: file_id) }
    @old_files = @new_files = nil
  end
end
