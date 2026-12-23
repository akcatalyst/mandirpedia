require "test_helper"

class MehndiTryOnTest < ActiveSupport::TestCase
  def design(**attrs)
    Mehndi::Design.new(title: "Bridal", image_url: "https://example.com/bridal.jpg", published: true, **attrs)
  end

  test "transparency is read from PNG and WebP headers" do
    assert ImageAlpha.transparent?(png_file(colour_type: 6).path)
    assert_not ImageAlpha.transparent?(png_file(colour_type: 2).path)
    assert ImageAlpha.transparent?(webp_file(alpha: true).path)
    assert_not ImageAlpha.transparent?(webp_file(alpha: false).path)
    assert_not ImageAlpha.transparent?(jpeg_file.path)
  end

  test "a design without try-on is still valid and sends no try_on" do
    item = design
    assert item.valid?, item.errors.full_messages.to_sentence
    assert_nil item.try_on_json
  end

  test "an uploaded transparent PNG is stored in its own folder" do
    with_fake_storage do |uploads|
      item = design(placement: "full_palm")
      item.overlay = png_file(colour_type: 6)
      assert item.save, item.errors.full_messages.to_sentence
      assert_equal "mehndi_overlays", uploads.last[:folder]
      assert_equal "image/png", uploads.last[:content_type]
      assert_match %r{/mehndi_overlays/}, item.overlay_url
      assert_equal({ overlay_url: item.overlay_url, placement: "full_palm", body_part: "hand", meta: {} }, item.try_on_json)
    end
  end

  test "images without a transparent background are refused" do
    [png_file(colour_type: 2), jpeg_file, webp_file(alpha: false)].each do |file|
      item = design(placement: "full_palm")
      item.overlay = file
      assert_not item.valid?
      assert item.errors[:overlay].any?, "expected an error for #{file.path}"
    end
  end

  test "a try-on image needs a placement, and only known placements" do
    item = design(overlay_url: "https://example.com/o.png")
    assert_not item.valid?
    assert item.errors[:placement].any?

    item.placement = "elbow"
    assert_not item.valid?

    item.placement = "ankle"
    assert item.valid?
    assert_equal "foot", item.try_on_json[:body_part]
  end

  test "fine-tuning numbers are cleaned and range-checked" do
    item = design(overlay_url: "https://example.com/o.png", placement: "wrist",
                  overlay_scale: "1.2", overlay_rotation: "", overlay_offset_x: "-0.1")
    assert item.valid?, item.errors.full_messages.to_sentence
    assert_equal({ "scale" => 1.2, "offset_x" => -0.1 }, item.overlay_meta)

    item.overlay_scale = "9"
    assert_not item.valid?
    item.overlay_scale = "big"
    assert_not item.valid?
  end

  test "removing the try-on image clears it" do
    with_fake_storage do
      item = design(placement: "full_palm")
      item.overlay = png_file(colour_type: 6)
      item.save!
      item.update!(remove_overlay: "1")
      assert_nil item.reload.overlay_url
      assert_nil item.placement
      assert_nil item.try_on_json
    end
  end
end
