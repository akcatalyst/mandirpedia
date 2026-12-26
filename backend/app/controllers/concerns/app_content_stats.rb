# Popularity for the Mehndi, Prompt AI and Wallpapers APIs: views, saves / copies, shares,
# likes and category opens sent by the apps, the counts in every item, ?sort=
# and favourites. Guide: docs/apps/POPULARITY_API.md
#
# Reading stays public. Writing (events, likes) needs the app's X-App-Key
# (Admin → App Login Settings) and a device_id, like the promo banners API.
#
# The including controller defines:
#   item_class   e.g. ::Mehndi::Design
#   use_name     what "use" is called in that app: "save", "copy" or "use"
# and may narrow visible_items / visible_categories (see WallpaperApi).
module AppContentStats
  extend ActiveSupport::Concern

  MAX_EVENTS = 50

  included do
    limit_requests to: 60, within: 1.minute, name: "content-events", only: %i[events item_event category_event]
    limit_requests to: 60, within: 1.minute, name: "content-likes", only: %i[like unlike]

    before_action :require_app!, only: %i[events item_event category_event like unlike]
  end

  # POST /events  { device_id, platform, app_version, events: [{ id | category, type, at }] }
  # Several at once, for apps that queue them. Unknown ones are skipped quietly.
  def events
    return device_id_missing if device_hash.nil?

    list = params[:events].is_a?(Array) ? params[:events].first(MAX_EVENTS) : []
    item_ids = visible_items.where(uuid: list.filter_map { |e| uuid(e[:id]) }).pluck(:uuid, :id).to_h
    category_ids = visible_categories.where(slug: list.filter_map { |e| e[:category].presence&.to_s }).pluck(:slug, :id).to_h

    rows = list.filter_map do |e|
      if e[:category].present?
        id = category_ids[e[:category].to_s]
        event_row(item_class.category_class, id, "open", e[:at]) if id && e[:type].to_s == "open"
      else
        id = item_ids[uuid(e[:id])]
        kind = item_kinds[e[:type].to_s]
        event_row(item_class, id, kind, e[:at]) if id && kind
      end
    end

    render json: { accepted: ContentEvent.record(rows) }, status: :accepted
  end

  # POST /<items>/:id/events  { type, device_id, platform, app_version }   one at a time
  def item_event
    return device_id_missing if device_hash.nil?

    item = visible_items.find_by!(uuid: params[:id].to_s)
    kind = item_kinds[params[:type].to_s] or return invalid_type(item_kinds.keys)
    ContentEvent.record([event_row(item_class, item.id, kind, nil)])
    head :no_content
  end

  # POST /categories/:slug/events  { type: "open", device_id, platform, app_version }
  def category_event
    return device_id_missing if device_hash.nil?

    category = visible_categories.find_by!(slug: params[:id].to_s)
    return invalid_type(%w[open]) unless params[:type].to_s == "open"

    ContentEvent.record([event_row(item_class.category_class, category.id, "open", nil)])
    head :no_content
  end

  # POST /<items>/:id/like  { device_id }
  def like
    return device_id_missing if device_hash.nil?

    item = visible_items.find_by!(uuid: params[:id].to_s)
    ContentLike.like(item, device_hash, host_app: host_app_value)
    render json: { liked: true, likes: item.reload.likes_count }
  end

  # DELETE /<items>/:id/like  { device_id }
  def unlike
    return device_id_missing if device_hash.nil?

    item = visible_items.find_by!(uuid: params[:id].to_s)
    ContentLike.unlike(item, device_hash)
    render json: { liked: false, likes: item.reload.likes_count }
  end

  private

  # What the calling app may list, count and like.
  def visible_items = item_class.visible

  def visible_categories = item_class.category_class.active

  # ?sort=popular|trending|newest   ?liked=true&device_id=… (this phone's favourites)
  def with_stats_filters(scope)
    if params[:liked].to_s == "true"
      scope = device_hash ? scope.where(id: ContentLike.where(item_type: item_class.name, device_hash: device_hash).select(:item_id)) : scope.none
    end
    item_class.refresh_trending_if_stale! if params[:sort].to_s == "trending"
    params[:sort].to_s.in?(AppItemPopularity::SORTS) ? scope.sorted_by(params[:sort]) : scope
  end

  # Called with the items on a page, so `liked` costs one query.
  def load_likes(items)
    @liked_ids =
      if device_hash && items.any?
        ContentLike.where(item_type: item_class.name, item_id: items.map(&:id), device_hash: device_hash).pluck(:item_id).to_set
      end
  end

  def stats_json(item)
    {
      stats: { views: item.views_count, use_name.pluralize.to_sym => item.uses_count, shares: item.shares_count, likes: item.likes_count },
      liked: @liked_ids ? @liked_ids.include?(item.id) : false
    }
  end

  # GET /categories?sort=default|popular|trending
  #   popular:  opens (all time) + the popularity scores of its visible items
  #   trending: the same over the last 7 days
  # Ties and zero scores keep the admin's order. The top 5 by trending score
  # get "trending": true, whatever the sort.
  def render_categories(count_key)
    item_class.refresh_trending_if_stale!
    items = visible_items
    counts = items.group(:category_id).count
    popular = items.group(:category_id).sum(Arel.sql(item_class.popular_score_sql))
    trending = items.group(:category_id).sum(:trending_score)
    categories = visible_categories.ordered.to_a

    score = {
      "popular" => ->(c) { c.opens_count * AppItemPopularity::WEIGHTS["open"] + popular.fetch(c.id, 0) },
      "trending" => ->(c) { c.trending_score + trending.fetch(c.id, 0) }
    }
    badges = categories.map { |c| [score["trending"].(c), c] }.select { |s, _| s.positive? }
                       .max_by(AppCategory::TRENDING_BADGES) { |s, _| s }.map { |_, c| c.id }.to_set
    if (by = score[params[:sort].to_s])
      categories = categories.each_with_index.sort_by { |c, i| [-by.(c), i] }.map(&:first)
    end

    render json: {
      categories: categories.map do |c|
        { name: c.name, slug: c.slug, count_key => counts[c.id] || 0, group: c.group, icon_url: c.icon_url,
          trending: badges.include?(c.id) }
      end
    }
  end

  # The names the app sends → how they are stored.
  def item_kinds = { "view" => "view", use_name => "use", "share" => "share" }

  def event_row(klass, id, kind, at)
    now = Time.current
    at = (Time.zone.parse(at.to_s) rescue nil) if at
    at = now if at.nil? || at > now + 5.minutes || at < now - 7.days # phones with a wrong clock
    { item_type: klass.name, item_id: id, kind: ContentEvent.kinds.fetch(kind), day: at.to_date,
      device_hash: device_hash, host_app: host_app_value, platform: ContentEvent.platforms[platform] || 0,
      app_version: params[:app_version].to_s.first(30).presence, created_at: at }
  end

  def invalid_type(allowed)
    render json: { error: { code: "invalid_type", message: "type must be one of: #{allowed.join(', ')}." } }, status: :unprocessable_entity
  end

  def uuid(value)
    value.to_s[/\A\h{8}-\h{4}-\h{4}-\h{4}-\h{12}\z/]
  end

  def require_app!
    key = request.headers["X-App-Key"].to_s
    @current_app = AppAuthSetting.active.find_by(client_key: key) if key.present?
    render json: { error: { code: "unknown_app", message: "Missing or invalid X-App-Key header." } }, status: :unauthorized unless @current_app
  end

  def host_app_value = @current_app && AppSource::APPS[@current_app.app_name.to_sym]

  def platform = params[:platform].to_s.downcase.presence_in(%w[android ios web])

  def device_hash
    return @device_hash if defined?(@device_hash)

    @device_hash = params[:device_id].present? ? DeviceHash.call(params[:device_id].to_s.first(100)) : nil
  end

  def device_id_missing
    render json: { error: { code: "device_id_missing", message: "Send device_id: a random id the app makes once and keeps." } },
           status: :unprocessable_entity
  end
end
