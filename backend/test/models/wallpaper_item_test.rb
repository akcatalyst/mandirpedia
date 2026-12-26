require "test_helper"

class WallpaperItemTest < ActiveSupport::TestCase
  def mp4_file(brand = "mp42") = temp_file([24].pack("N") + "ftyp#{brand}".b + "\x00\x00\x00\x00mp42isom".b + "\x00".b * 40, ".mp4")

  def with_storage
    deleted = []
    with_fake_storage do |uploads|
      original = ImageStorage.method(:delete)
      ImageStorage.define_singleton_method(:delete) { |provider:, file_id:| deleted << file_id }
      yield uploads, deleted
    ensure
      ImageStorage.define_singleton_method(:delete, original)
    end
  end

  test "an uploaded video makes it live and gives it a still" do
    with_storage do |uploads, _|
      item = Wallpaper::Item.create!(title: "Live", video: mp4_file)
      assert item.reload.media_live?
      assert_equal [{ content_type: "video/mp4", folder: "wallpaper_videos" }], uploads
      assert_equal "#{item.video_url}/ik-thumbnail.jpg", item.image_url
      assert_equal "#{item.image_url}?tr=w-400", item.thumbnail_url
    end
  end

  test "a new video replaces the old one and its still" do
    with_storage do |_, deleted|
      item = Wallpaper::Item.create!(title: "Live", video: mp4_file)
      item = Wallpaper::Item.find(item.id)
      item.update!(video: mp4_file, image_url: item.image_url) # as the admin form sends it
      assert_equal "#{item.video_url}/ik-thumbnail.jpg", item.image_url
      assert_equal ["file-1"], deleted
      item.destroy!
      assert_equal ["file-1", "file-2"], deleted
    end
  end

  test "removing the video needs another image if the image came from it" do
    with_storage do |_, deleted|
      item = Wallpaper::Item.create!(title: "Live", video: mp4_file)
      item = Wallpaper::Item.find(item.id)
      assert_not item.update(video_url: "")
      assert_empty deleted
      assert item.update(video_url: "", image_url: "https://example.com/a.jpg")
      assert item.reload.media_image?
      assert_nil item.video_url
      assert_equal "https://example.com/a.jpg", item.thumbnail_url
      assert_equal ["file-1"], deleted
    end
  end

  test "an own image is kept next to the video" do
    with_storage do
      item = Wallpaper::Item.create!(title: "Live", video: mp4_file, image_url: "https://example.com/a.jpg")
      assert_equal "https://example.com/a.jpg", item.image_url
    end
  end

  test "refuses a video that isn't an MP4, no media, and unknown apps" do
    assert_includes Wallpaper::Item.new(title: "x", video: jpeg_file).tap(&:valid?).errors[:video], "must be an MP4"
    assert Wallpaper::Item.new(title: "x").tap(&:valid?).errors[:image].any?
    assert Wallpaper::Item.new(title: "x", video_url: "https://example.com/a.mp4").tap(&:valid?).errors[:image].any?
    assert Wallpaper::Item.new(title: "x", host_apps: [99]).tap(&:valid?).errors[:host_apps].any?
  end

  test "accepts the usual kinds of MP4 but not a .mov" do
    errors = ->(brand) { Wallpaper::Item.new(title: "x", video: mp4_file(brand)).tap(&:valid?).errors[:video] }
    %w[isom mp42 avc1 iso5 iso6].each { |brand| assert_empty errors.(brand), brand }
    assert_equal ["must be an MP4"], errors.("qt  ")
  end

  test "images may be 10 MB here, still 5 MB for Mehndi" do
    big = temp_file("\xFF\xD8\xFF\xE0".b + "\x00".b * 6.megabytes, ".jpg")
    assert_empty Wallpaper::Item.new(title: "x", image: big).tap(&:valid?).errors[:image]
    assert_equal ["must be smaller than 5 MB"], Mehndi::Design.new(title: "x", image: big).tap(&:valid?).errors[:image]
  end
end
