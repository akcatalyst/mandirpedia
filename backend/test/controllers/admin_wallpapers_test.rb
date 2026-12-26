require "test_helper"

class AdminWallpapersTest < ActionDispatch::IntegrationTest
  include Devise::Test::IntegrationHelpers

  # See AdminMehndiDesignsTest: the admin layout needs these built files.
  builds = Rails.root.join("app/assets/builds")
  system("bin/rails", "dartsass:build", out: File::NULL, err: File::NULL) unless builds.join("active_admin.css").exist?
  FileUtils.touch(builds.join("active_admin.js"))

  setup do
    sign_in User.create!(email: "admin@example.com", password: "test-password-123", role: :admin)
    @category = Wallpaper::Category.create!(name: "Gods")
    @item = Wallpaper::Item.create!(title: "Hanuman", image_url: "https://example.com/a.jpg", video_url: "https://example.com/a.mp4",
                                    published: true, category: @category, host_app_names: %w[hanuman_chalisa])
  end

  test "all pages open" do
    ContentEvent.record([{ item_type: "Wallpaper::Item", item_id: @item.id, kind: 1, day: Date.current, device_hash: "x",
                           host_app: 0, platform: 1, app_version: nil, created_at: Time.current }])
    ["/admin/wallpapers", "/admin/wallpapers?scope=in_mandirpedia", "/admin/wallpapers?q[media_type_eq]=1", "/admin/wallpapers/new",
     "/admin/wallpapers/#{@item.id}/edit", "/admin/wallpaper_categories", "/admin/wallpaper_categories/new",
     "/admin/wallpaper_categories/#{@category.id}", "/admin/dashboard"].each do |path|
      get path
      assert_response :success, path
    end
    get "/admin/wallpapers/#{@item.id}"
    assert_response :success
    assert_select "td", text: "Hanuman Chalisa"
  end

  test "create, change apps and delete" do
    with_fake_storage do
      image = Rack::Test::UploadedFile.new(jpeg_file.path, "image/jpeg")
      post "/admin/wallpapers", params: { wallpaper_item: { title: "New", image: image, published: "1", category_id: @category.id,
                                                           host_app_names: ["", "mandirpedia", "indian_space_hub"] } }
      assert_response :redirect
      item = Wallpaper::Item.find_by!(title: "New")
      assert_equal [1, 4], item.host_apps

      patch "/admin/wallpapers/#{item.id}", params: { wallpaper_item: { host_app_names: [""] } }
      assert_empty item.reload.host_apps

      delete "/admin/wallpapers/#{item.id}"
      assert_not Wallpaper::Item.exists?(item.id)
    end
  end
end
