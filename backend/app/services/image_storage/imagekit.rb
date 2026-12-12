require "net/http"

# Stores images on ImageKit (imagekit.io). Needs IMAGEKIT_PRIVATE_KEY.
class ImageStorage::Imagekit
  UPLOAD_URL = "https://upload.imagekit.io/api/v1/files/upload".freeze
  FILES_URL = "https://api.imagekit.io/v1/files".freeze
  EXTENSIONS = { "image/jpeg" => "jpg", "image/png" => "png", "image/webp" => "webp", "image/gif" => "gif", "video/mp4" => "mp4" }.freeze

  def upload(path:, content_type:, folder:)
    File.open(path, "rb") do |file|
      name = "#{SecureRandom.uuid}.#{EXTENSIONS.fetch(content_type)}"
      request = Net::HTTP::Post.new(URI(self.class::UPLOAD_URL))
      request.set_form([
        ["file", file, { filename: name, content_type: content_type }],
        ["fileName", name],
        ["folder", "/#{folder}"],
        ["useUniqueFileName", "false"]
      ], "multipart/form-data")

      response = send_request(request)
      raise ImageStorage::Error, error_message(response) unless response.is_a?(Net::HTTPSuccess)

      data = JSON.parse(response.body)
      { url: data.fetch("url"), file_id: data.fetch("fileId") }
    end
  rescue JSON::ParserError, KeyError => e
    raise ImageStorage::Error, "ImageKit sent an unexpected reply (#{e.class})."
  end

  def delete(file_id)
    response = send_request(Net::HTTP::Delete.new(URI("#{self.class::FILES_URL}/#{ERB::Util.url_encode(file_id)}")))
    return true if response.is_a?(Net::HTTPSuccess) || response.is_a?(Net::HTTPNotFound)

    raise ImageStorage::Error, error_message(response)
  end

  def thumbnail_url(url)
    "#{url}#{url.include?('?') ? '&' : '?'}tr=w-400"
  end

  # A still frame of an uploaded video, made by ImageKit on request.
  def video_poster_url(url)
    "#{url.split('?').first}/ik-thumbnail.jpg"
  end

  private

  def send_request(request)
    key = ENV["IMAGEKIT_PRIVATE_KEY"].to_s.strip
    raise ImageStorage::Error, "Image uploads aren't set up yet. Add IMAGEKIT_PRIVATE_KEY, or use an image link." if key.empty?

    request.basic_auth(key, "")
    uri = request.uri
    Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 10, read_timeout: 30, write_timeout: 30) do |http|
      http.request(request)
    end
  rescue Timeout::Error, SocketError, SystemCallError, IOError, OpenSSL::SSL::SSLError => e
    raise ImageStorage::Error, "Couldn't reach ImageKit (#{e.class}). Please try again."
  end

  def error_message(response)
    return "ImageKit rejected the key. Check IMAGEKIT_PRIVATE_KEY and its Media management permission." if response.code == "401"

    detail = begin
      JSON.parse(response.body.to_s)["message"]
    rescue JSON::ParserError, TypeError
      nil
    end
    "ImageKit error #{response.code}#{": #{detail}" if detail}".truncate(200)
  end
end
