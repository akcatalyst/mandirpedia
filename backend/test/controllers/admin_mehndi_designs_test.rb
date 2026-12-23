require "test_helper"

class AdminMehndiDesignsTest < ActionDispatch::IntegrationTest
  include Devise::Test::IntegrationHelpers

  # The admin layout links active_admin.css/.js. Outside tests a missing asset is
  # ignored; in tests it raises, so make sure both exist (app/assets/builds is git-ignored).
  def self.prepare_admin_assets
    builds = Rails.root.join("app/assets/builds")
    system("bin/rails", "dartsass:build", out: File::NULL, err: File::NULL) unless builds.join("active_admin.css").exist?
    FileUtils.touch(builds.join("active_admin.js"))
  end
  prepare_admin_assets

  setup do
    sign_in User.create!(email: "admin@example.com", password: "test-password-123", role: :admin)
    @design = Mehndi::Design.create!(title: "Palm", image_url: "https://example.com/palm.jpg", published: true,
                                     overlay_url: "https://example.com/palm.png", placement: "full_palm")
  end

  test "list, form and detail pages show the try-on fields" do
    get "/admin/mehndi_designs"
    assert_response :success
    assert_includes response.body, "Try-on"

    get "/admin/mehndi_designs", params: { scope: "try_on_ready" }
    assert_response :success

    get "/admin/mehndi_designs/new"
    assert_response :success
    assert_includes response.body, "AR try-on"
    assert_includes response.body, "Bridal full hand"

    get "/admin/mehndi_designs/#{@design.id}/edit"
    assert_response :success
    assert_includes response.body, "Remove the try-on image"

    get "/admin/mehndi_designs/#{@design.id}"
    assert_response :success
    assert_includes response.body, "Full palm"
  end

  test "uploading a try-on image from the admin form" do
    with_fake_storage do |uploads|
      file = Rack::Test::UploadedFile.new(png_file(colour_type: 6).path, "image/png")
      patch "/admin/mehndi_designs/#{@design.id}", params: {
        mehndi_design: { overlay: file, placement: "back_hand", overlay_scale: "0.9" }
      }
      assert_response :redirect
      @design.reload
      assert_equal "back_hand", @design.placement
      assert_equal 0.9, @design.overlay_scale
      assert_equal "mehndi_overlays", uploads.last[:folder]
    end
  end

  test "a non-transparent image is refused with a clear message" do
    file = Rack::Test::UploadedFile.new(jpeg_file.path, "image/jpeg")
    patch "/admin/mehndi_designs/#{@design.id}", params: { mehndi_design: { overlay: file } }
    assert_response :success # the form again, with the error
    assert_includes response.body, "transparent background"
  end
end
