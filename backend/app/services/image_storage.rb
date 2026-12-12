# Where uploaded images are kept. Nothing else in the app knows which provider
# is used, so switching is:
#
#   1. Add app/services/image_storage/<name>.rb with the same methods as
#      imagekit.rb: upload, delete and thumbnail_url (video_poster_url is optional).
#   2. Add it to PROVIDERS below.
#   3. Set IMAGE_STORAGE=<name> on the server.
#
# Every image remembers its provider, so old images keep working after a switch.
module ImageStorage
  class Error < StandardError; end

  Stored = Struct.new(:url, :file_id, :provider, keyword_init: true)

  PROVIDERS = {
    "imagekit" => "ImageStorage::Imagekit"
  }.freeze

  def self.upload(path:, content_type:, folder:)
    name = ENV["IMAGE_STORAGE"].presence || "imagekit"
    result = provider(name).upload(path: path, content_type: content_type, folder: folder)
    Stored.new(url: result.fetch(:url), file_id: result.fetch(:file_id), provider: name)
  end

  # Never raises: a leftover file must not stop an admin from saving or deleting.
  def self.delete(provider:, file_id:)
    provider(provider).delete(file_id)
  rescue Error => e
    Rails.logger.error("[ImageStorage] could not delete #{provider} file #{file_id}: #{e.message}")
    false
  end

  # A smaller copy for lists. Images from outside links are returned unchanged.
  def self.thumbnail_url(provider:, url:)
    PROVIDERS.key?(provider) ? provider(provider).thumbnail_url(url) : url
  end

  # A still picture for a video, shown while it loads. nil if the provider can't make one.
  def self.video_poster_url(provider:, url:)
    klass = PROVIDERS.key?(provider) ? provider(provider) : nil
    klass.respond_to?(:video_poster_url) ? klass.video_poster_url(url) : nil
  end

  def self.provider(name)
    class_name = PROVIDERS[name] or raise Error, "Unknown image storage \"#{name}\"."
    class_name.constantize.new
  end
  private_class_method :provider
end
