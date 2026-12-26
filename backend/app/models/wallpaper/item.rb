# One wallpaper, still or live, shown in one app, several, or all of them.
#
#   image_url   the wallpaper, or the still picture of a live one
#   video_url   the MP4 of a live wallpaper; empty for a still one
#   media_type  image or live, worked out from video_url when saved
#   host_apps   AppSource numbers of the apps that show it; empty = every app
class Wallpaper::Item < ApplicationRecord
  include AppItem

  VIDEO_TYPE = "video/mp4".freeze
  MAX_VIDEO_SIZE = 20.megabytes

  belongs_to :category, class_name: "Wallpaper::Category", optional: true

  enum :media_type, { image: 0, live: 1 }, prefix: :media

  normalizes :video_url, with: ->(url) { url.strip.presence }

  validates :video_url, format: { with: %r{\Ahttps?://\S+\z}, message: "must start with http:// or https://" }, allow_nil: true
  validate :video_file_valid
  validate :host_apps_known

  before_save :store_video
  before_save -> { self.media_type = video_url.present? ? :live : :image }
  after_destroy :retire_stored_video

  # What one app may show.
  scope :for_app, ->(app_number) {
    where("#{table_name}.host_apps = '{}' OR ? = ANY(#{table_name}.host_apps)", app_number)
  }

  def self.max_image_size = 10.megabytes

  def self.ransackable_attributes(auth_object = nil) = super + %w[media_type]

  # ------------------------------------------------------------ apps

  # host_apps holds AppSource numbers; the admin form works with names.
  def host_app_names
    host_apps.filter_map { |n| AppSource::APPS.key(n)&.to_s }
  end

  def host_app_names=(names)
    self.host_apps = Array(names).reject(&:blank?).filter_map { |name| AppSource::APPS[name.to_sym] }.uniq
  end

  def host_apps_label
    host_apps.empty? ? "All apps" : host_app_names.map { |name| AppSource.label(name) }.join(", ")
  end

  # ------------------------------------------------------------ video

  # A file waiting to be uploaded when the wallpaper is saved.
  attr_reader :video

  def video=(file)
    @video = file if file.respond_to?(:path)
  end

  private

  # An uploaded video gets its still picture from the storage, so a picture is
  # only needed without one, or when the video the picture came from goes away.
  def image_present_and_valid
    return if video && image.nil? && image_url.blank?

    super
    if image.nil? && video.nil? && video_url_changed? && image_from_stored_video?
      errors.add(:image, "came from the old video. Upload a new one or add an image link")
    end
  end

  def video_file_valid
    return unless video

    errors.add(:video, "must be an MP4") unless mp4?(video.path)
    errors.add(:video, "must be smaller than #{MAX_VIDEO_SIZE / 1.megabyte} MB") if File.size(video.path) > MAX_VIDEO_SIZE
  end

  # Checked by the file's bytes, so renaming a file to .mp4 doesn't pass. Marcel
  # takes some MP4s (brands avc1, iso5, iso6) for QuickTime; a real .mov is "qt  ".
  def mp4?(path)
    header = File.binread(path, 12).to_s
    header[4, 4] == "ftyp" && header[8, 4] != "qt  " &&
      File.open(path, "rb") { |file| Marcel::MimeType.for(file) }.in?([VIDEO_TYPE, "video/quicktime"])
  end

  def host_apps_known
    unknown = host_apps - AppSource::APPS.values
    errors.add(:host_apps, "unknown app numbers: #{unknown.join(', ')}") if unknown.any?
  end

  def store_video
    # A link replaced a still made from a video, so it's no longer in our storage.
    self.image_provider = nil if image_url_changed? && image_file_id.blank?

    if video
      still_needed = image_url.blank? || image_from_stored_video?
      stored = ImageStorage.upload(path: video.path, content_type: VIDEO_TYPE, folder: "wallpaper_videos")
      retire_stored_video
      (@new_images ||= []) << [stored.provider, stored.file_id]
      assign_attributes(video_url: stored.url, video_file_id: stored.file_id, video_provider: stored.provider)
      use_still_from(stored) if still_needed
      @video = nil
    elsif video_url_changed? && video_file_id.present? && !video_file_id_changed?
      # The uploaded video was replaced by a link, or removed.
      retire_stored_video
      self.video_file_id = self.video_provider = nil
    end
  rescue ImageStorage::Error => e
    errors.add(:video, "couldn't be uploaded. #{e.message}")
    throw :abort
  end

  def use_still_from(stored)
    still = ImageStorage.video_poster_url(provider: stored.provider, url: stored.url)
    raise ImageStorage::Error, "Add an image too: this storage can't make one from the video." if still.blank?

    # No file id: the still belongs to the video and is deleted with it.
    assign_attributes(image_url: still, image_file_id: nil, image_provider: stored.provider)
  end

  def image_from_stored_video?
    return false if video_file_id_in_database.blank? || image_url.blank?

    image_url == ImageStorage.video_poster_url(provider: video_provider_in_database, url: video_url_in_database)
  end

  # Deleted from storage only once the change is saved (AppItem's after_commit).
  def retire_stored_video
    file_id, provider = video_file_id_in_database, video_provider_in_database
    (@old_images ||= []) << [provider, file_id] if file_id.present?
  end
end
