# Does a PNG or WebP file have transparency? Read from the file's header bytes,
# so no image library is needed. Used for Mehndi try-on images, which must be
# see-through around the design (a white box would hide the hand).
module ImageAlpha
  PNG_SIGNATURE = "\x89PNG\r\n\x1A\n".b

  def self.transparent?(path)
    File.open(path, "rb") do |file|
      head = file.read(64).to_s.b
      if head.start_with?(PNG_SIGNATURE)
        png_alpha?(file, head)
      elsif head[0, 4] == "RIFF" && head[8, 4] == "WEBP"
        webp_alpha?(head)
      else
        false
      end
    end
  end

  # Colour types 4 (grey + alpha) and 6 (RGBA) have an alpha channel. Other
  # types can still be transparent through a tRNS chunk before the image data.
  def self.png_alpha?(file, head)
    return true if [4, 6].include?(head.getbyte(25))

    file.seek(8)
    loop do
      header = file.read(8)
      return false if header.nil? || header.bytesize < 8

      length, type = header.unpack("Na4")
      return true if type == "tRNS"
      return false if %w[IDAT IEND].include?(type) || length > 50_000_000

      file.seek(length + 4, IO::SEEK_CUR) # data + CRC
    end
  end

  def self.webp_alpha?(head)
    case head[12, 4]
    when "VP8X" then (head.getbyte(20) & 0x10).positive?
    when "VP8L" then ((head[21, 4].unpack1("V") >> 28) & 1) == 1
    else false # "VP8 ": lossy WebP without an alpha chunk
    end
  end
  private_class_method :png_alpha?, :webp_alpha?
end
