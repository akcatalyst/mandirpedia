require "test_helper"

class MehndiDesignsApiTest < ActionDispatch::IntegrationTest
  setup do
    Rails.cache.clear
    @category = Mehndi::Category.create!(name: "Bridal Mehndi", slug: "bridal-mehndi")
    @plain = Mehndi::Design.create!(title: "Plain", image_url: "https://example.com/plain.jpg", published: true, category: @category)
    @hand = Mehndi::Design.create!(title: "Palm", image_url: "https://example.com/palm.jpg", published: true, category: @category,
                                   overlay_url: "https://example.com/palm.png", placement: "full_palm", overlay_scale: "1.1")
    @foot = Mehndi::Design.create!(title: "Foot", image_url: "https://example.com/foot.jpg", published: true,
                                   overlay_url: "https://example.com/foot.png", placement: "foot_top")
    @app_setting = AppAuthSetting.create!(app_name: :mehndi_design, display_name: "Mehndi Design")
  end

  def designs(params = {})
    get "/api/v1/mehndi/designs", params: params
    assert_response :success
    response.parsed_body
  end

  test "existing fields are unchanged and try_on is added" do
    body = designs
    assert_equal 3, body["total"]
    plain = body["designs"].find { |d| d["title"] == "Plain" }
    assert_equal %w[category created_at description featured id image_url liked stats tags thumbnail_url title try_on].sort, plain.keys.sort
    assert_equal "https://example.com/plain.jpg", plain["image_url"]
    assert_equal({ "views" => 0, "saves" => 0, "shares" => 0, "likes" => 0 }, plain["stats"])
    assert_nil plain["try_on"]

    palm = body["designs"].find { |d| d["title"] == "Palm" }
    assert_equal({ "overlay_url" => "https://example.com/palm.png", "placement" => "full_palm", "body_part" => "hand",
                   "meta" => { "scale" => 1.1 } }, palm["try_on"])
  end

  test "try-on filters" do
    assert_equal %w[Foot Palm], designs(try_on: "true")["designs"].map { |d| d["title"] }.sort
    assert_equal %w[Palm], designs(body_part: "hand")["designs"].map { |d| d["title"] }
    assert_equal %w[Foot], designs(body_part: "foot")["designs"].map { |d| d["title"] }
    assert_equal %w[Palm], designs(placement: "full_palm")["designs"].map { |d| d["title"] }
    assert_equal 3, designs(placement: "nonsense")["total"], "unknown values are ignored, like before"
  end

  test "single design includes try_on" do
    get "/api/v1/mehndi/designs/#{@hand.uuid}"
    assert_response :success
    assert_equal "full_palm", response.parsed_body.dig("design", "try_on", "placement")
  end

  test "views, saves and shares count once per device per day" do
    headers = { "X-App-Key" => @app_setting.client_key }
    events = [{ id: @plain.uuid, type: "view" }, { id: @plain.uuid, type: "view" }, { id: @plain.uuid, type: "save" },
              { id: @plain.uuid, type: "share" }]
    post "/api/v1/mehndi/events", params: { device_id: "phone-1", platform: "android", events: events }, headers: headers, as: :json
    assert_response :accepted
    assert_equal 3, response.parsed_body["accepted"]

    # Same phone again today: nothing new. Another phone: counted.
    post "/api/v1/mehndi/events", params: { device_id: "phone-1", events: events }, headers: headers, as: :json
    assert_equal 0, response.parsed_body["accepted"]
    post "/api/v1/mehndi/events", params: { device_id: "phone-2", events: [{ id: @plain.uuid, type: "view" }] }, headers: headers, as: :json

    @plain.reload
    assert_equal [2, 1, 1], [@plain.views_count, @plain.uses_count, @plain.shares_count]
  end

  test "events without the app key are refused" do
    post "/api/v1/mehndi/events", params: { device_id: "phone-1", events: [{ id: @plain.uuid, type: "view" }] }, as: :json
    assert_response :unauthorized
    assert_equal 0, @plain.reload.views_count
  end

  test "likes count once per device and never go below zero" do
    headers = { "X-App-Key" => @app_setting.client_key }
    2.times { post "/api/v1/mehndi/designs/#{@plain.uuid}/like", params: { device_id: "phone-1" }, headers: headers, as: :json }
    assert_equal 1, response.parsed_body["likes"]
    post "/api/v1/mehndi/designs/#{@plain.uuid}/like", params: { device_id: "phone-2" }, headers: headers, as: :json
    assert_equal 2, response.parsed_body["likes"]

    get "/api/v1/mehndi/designs/#{@plain.uuid}", params: { device_id: "phone-1" }
    assert response.parsed_body.dig("design", "liked")

    2.times { delete "/api/v1/mehndi/designs/#{@plain.uuid}/like", params: { device_id: "phone-1" }, headers: headers, as: :json }
    assert_equal 1, response.parsed_body["likes"]
    assert_equal 1, @plain.reload.likes_count
  end
end
