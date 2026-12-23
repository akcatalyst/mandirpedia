ENV["RAILS_ENV"] ||= "test"
require_relative "../config/environment"
require "rails/test_help"
require "zlib"

module TestImages
  # A tiny real PNG. colour_type 6 = RGBA (transparent), 2 = RGB (no alpha).
  def png_file(colour_type:)
    channels = colour_type == 6 ? 4 : 3
    raw = ("\x00".b + ("\x00".b * channels * 2)) * 2 # 2×2, filter byte per row
    chunk = ->(type, data) { [data.bytesize].pack("N") + type + data + [Zlib.crc32(type + data)].pack("N") }
    bytes = "\x89PNG\r\n\x1A\n".b +
            chunk.("IHDR", [2, 2, 8, colour_type, 0, 0, 0].pack("NNCCCCC")) +
            chunk.("IDAT", Zlib::Deflate.deflate(raw)) +
            chunk.("IEND", "")
    temp_file(bytes, ".png")
  end

  # Just enough of a WebP header for type and alpha detection.
  def webp_file(alpha:)
    vp8x = "VP8X".b + [10].pack("V") + [alpha ? 0x10 : 0].pack("C") + "\x00".b * 9
    temp_file("RIFF".b + [4 + vp8x.bytesize].pack("V") + "WEBP".b + vp8x, ".webp")
  end

  def jpeg_file
    temp_file("\xFF\xD8\xFF\xE0".b + "\x00\x10JFIF\x00".b + "\x00".b * 40 + "\xFF\xD9".b, ".jpg")
  end

  def temp_file(bytes, extension)
    file = Tempfile.new(["test", extension], binmode: true)
    file.write(bytes)
    file.flush
    file.rewind
    (@temp_files ||= []) << file
    file
  end

  # Uploads go to a fake store instead of ImageKit.
  def with_fake_storage
    uploads = []
    original = ImageStorage.method(:upload)
    ImageStorage.define_singleton_method(:upload) do |path:, content_type:, folder:|
      uploads << { content_type: content_type, folder: folder }
      ImageStorage::Stored.new(url: "https://ik.imagekit.io/test/#{folder}/#{uploads.size}.png", file_id: "file-#{uploads.size}",
                               provider: "imagekit")
    end
    ImageStorage.define_singleton_method(:delete) { |provider:, file_id:| true }
    yield uploads
  ensure
    ImageStorage.define_singleton_method(:upload, original)
  end
end

class ActiveSupport::TestCase
  include TestImages

  teardown { (@temp_files || []).each(&:close!) }
end
