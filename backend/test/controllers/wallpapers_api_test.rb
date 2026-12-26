require "test_helper"

class WallpapersApiTest < ActionDispatch::IntegrationTest
  BASE = "/api/v1/wallpapers".freeze

  setup do
    Rails.cache.clear
    @chalisa = AppAuthSetting.create!(app_name: :hanuman_chalisa, display_name: "Hanuman Chalisa")
    @space = AppAuthSetting.create!(app_name: :indian_space_hub, display_name: "Space Hub")
    @gods = Wallpaper::Category.create!(name: "Gods")
    @galaxy = Wallpaper::Category.create!(name: "Galaxy")
    @everywhere = wallpaper("Everywhere", category: @gods)
    @hanuman = wallpaper("Hanuman", category: @gods, host_app_names: %w[hanuman_chalisa])
    @rocket = wallpaper("Rocket", category: @galaxy, host_app_names: %w[indian_space_hub], video_url: "https://example.com/r.mp4")
  end

  def wallpaper(title, **attrs)
    Wallpaper::Item.create!(title: title, image_url: "https://example.com/a.jpg", published: true, **attrs)
  end

  def call(verb, path, app: @chalisa, **params)
    headers = app ? { "X-App-Key" => app.client_key } : {}
    options = { params: params, headers: headers }
    options[:as] = :json unless verb == :get
    public_send(verb, "#{BASE}#{path}", **options)
    response.parsed_body
  end

  def titles(...) = call(:get, "/items", ...)["wallpapers"].map { |w| w["title"] }.sort

  test "each app only gets its own wallpapers" do
    assert_equal %w[Everywhere Hanuman], titles
    assert_equal %w[Everywhere Rocket], titles(app: @space)

    call(:get, "/items/#{@rocket.uuid}")
    assert_response :not_found
    call(:get, "/items/#{@rocket.uuid}", app: @space)
    assert_response :success
  end

  test "every call needs a valid app key" do
    [[:get, "/items"], [:get, "/items/#{@everywhere.uuid}"], [:get, "/categories"], [:post, "/events"],
     [:post, "/items/#{@everywhere.uuid}/events"], [:post, "/categories/gods/events"],
     [:post, "/items/#{@everywhere.uuid}/like"], [:delete, "/items/#{@everywhere.uuid}/like"]].each do |verb, path|
      call(verb, path, app: nil, device_id: "phone")
      assert_response :unauthorized, "#{verb} #{path}"
    end
  end

  test "hidden wallpapers and categories are left out" do
    @hanuman.update!(published: false)
    assert_equal %w[Everywhere], titles
    @gods.update!(active: false)
    assert_empty titles
  end

  test "filters work together with the app restriction" do
    assert_equal %w[Rocket], titles(app: @space, type: "live")
    assert_equal %w[Everywhere], titles(app: @space, type: "image")
    assert_empty titles(type: "live")
    assert_empty titles(query: "rocket")
    assert_empty titles(category: "galaxy")
    %w[popular trending latest].each { |sort| assert_equal %w[Everywhere Hanuman], titles(sort: sort) }
  end

  test "a live wallpaper has a video, a still one doesn't" do
    items = call(:get, "/items", app: @space)["wallpapers"].index_by { |w| w["title"] }
    assert_equal ["live", "https://example.com/r.mp4"], items["Rocket"].values_at("type", "video_url")
    assert_equal ["image", nil], items["Everywhere"].values_at("type", "video_url")
    assert_equal({ "views" => 0, "uses" => 0, "shares" => 0, "likes" => 0 }, items["Rocket"]["stats"])
  end

  test "categories and their counts are per app" do
    assert_equal [["gods", 2]], call(:get, "/categories")["categories"].map { |c| c.values_at("slug", "wallpapers_count") }
    assert_equal [["galaxy", 1], ["gods", 1]],
                 call(:get, "/categories", app: @space)["categories"].map { |c| c.values_at("slug", "wallpapers_count") }.sort
  end

  test "uses count once per phone and day, and are kept per app" do
    use = [{ id: @everywhere.uuid, type: "use" }]
    assert_equal 1, call(:post, "/events", device_id: "phone-1", events: use + use)["accepted"]
    assert_equal 0, call(:post, "/events", device_id: "phone-1", events: use)["accepted"]
    call(:post, "/events", device_id: "phone-2", events: use)
    call(:post, "/events", app: @space, device_id: "phone-3", events: use)

    assert_equal 3, @everywhere.reload.uses_count
    assert_equal({ 0 => 2, 4 => 1 }, @everywhere.content_events.where(kind: :use).group(:host_app).count)

    travel 1.day do
      assert_equal 1, call(:post, "/events", device_id: "phone-1", events: use)["accepted"]
    end
  end

  test "an app can't count or like another app's wallpaper" do
    events = [{ id: @rocket.uuid, type: "use" }, { category: "galaxy", type: "open" }]
    assert_equal 0, call(:post, "/events", device_id: "phone", events: events)["accepted"]
    [[:post, "/items/#{@rocket.uuid}/events"], [:post, "/items/#{@rocket.uuid}/like"], [:post, "/categories/galaxy/events"]].each do |verb, path|
      call(verb, path, device_id: "phone", type: "use")
      assert_response :not_found, path
    end
    assert_equal [0, 0], [@rocket.reload.uses_count, @rocket.likes_count]
  end

  test "likes" do
    2.times { call(:post, "/items/#{@hanuman.uuid}/like", device_id: "phone") }
    assert_equal 1, response.parsed_body["likes"]
    assert_equal %w[Hanuman], titles(liked: true, device_id: "phone")
    call(:delete, "/items/#{@hanuman.uuid}/like", device_id: "phone")
    assert_equal 0, @hanuman.reload.likes_count
  end

  test "too many requests get 429" do
    store = ActionController::Base.cache_store
    store.define_singleton_method(:increment) { |*, **| 301 }
    get "#{BASE}/items", headers: { "X-App-Key" => @chalisa.client_key }, env: { "REMOTE_ADDR" => "8.8.8.8" }
    assert_response :too_many_requests
    assert_equal "60", response.headers["Retry-After"]
  ensure
    store.singleton_class.remove_method(:increment)
  end
end
