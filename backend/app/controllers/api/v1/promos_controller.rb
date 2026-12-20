# Promo banners: our apps promoting each other. Guide: app/controllers/api/v1/promos/README.md
#
#   GET  /api/v1/promos            banners this app may show now       (X-App-Key)
#   POST /api/v1/promos/events     views / taps / closes, in batches   (X-App-Key)
#   GET  /api/v1/promos/:id/go     records the tap, opens the store    (opened as a link)
#   POST /api/v1/promos/installs   first launch after an install       (X-App-Key of the new app)
#
# X-App-Key is the same client key as the shared login (Admin → App Login Settings).
class Api::V1::PromosController < Api::V1::BaseController
  include RequestLimits

  MAX_EVENTS = 50
  # How long apps keep the list. Short, so edits, switch-offs and deletes in Admin reach phones quickly.
  REFRESH_SECONDS = 600

  limit_requests to: 120, within: 1.minute, name: "promos-list", only: :index
  limit_requests to: 60, within: 1.minute, name: "promos-events", only: :events
  limit_requests to: 60, within: 1.minute, name: "promos-go", only: :go
  limit_requests to: 10, within: 1.hour, name: "promos-installs", only: :installs

  before_action :require_app!, except: :go

  def index
    banners = PromoBanner.for_app(host_app_value, platform: platform, placement: params[:placement].presence)
                         .includes(:app).limit(30).to_a
    banners.select! { |b| b.available_on?(platform) }
    skip = installed_packages
    banners.reject! { |b| (pkg = b.android_package) && (pkg == params[:package] || (b.hide_if_installed? && skip.include?(pkg))) }
    banners = drop_capped(banners) if params[:device_id].present?

    render json: { banners: banners.map { |b| banner_json(b) }, refresh_after_seconds: REFRESH_SECONDS }
  end

  def events
    return render_error("device_id_missing", "Send device_id: a random id the app makes once and keeps.", :unprocessable_entity) if params[:device_id].blank?
    list = params[:events].is_a?(Array) ? params[:events].first(MAX_EVENTS) : []
    known = PromoBanner.where(id: list.map { |e| e[:banner_id].to_i }).pluck(:id).to_set
    now = Time.current

    rows = list.filter_map do |e|
      kind = e[:type].to_s
      next unless kind.in?(%w[view click close]) && known.include?(e[:banner_id].to_i)

      at = Time.zone.parse(e[:at].to_s) rescue nil
      at = now if at.nil? || at > now + 5.minutes || at < now - 7.days # phones with a wrong clock
      event_row(e[:banner_id].to_i, kind, created_at: at)
    end
    PromoEvent.insert_all(rows) if rows.any?
    render json: { accepted: rows.size }, status: :accepted
  end

  def go
    banner = PromoBanner.includes(:app).find_by(id: params[:id])
    from = params[:from].to_s
    from = "unknown" unless AppSource::APPS.key?(from.to_sym)
    url = banner&.store_url(platform == "ios" ? "ios" : "android", from)
    return render_error("not_found", "This banner no longer exists.", :not_found) if url.blank?

    PromoEvent.create!(event_row(banner.id, "click", host_app: AppSource::APPS[from.to_sym]))
    redirect_to url, allow_other_host: true, status: :found
  end

  def installs
    referrer = Rack::Utils.parse_query(params[:referrer].to_s)
    id = referrer["utm_campaign"].to_s[/\Apromo_(\d+)\z/, 1]
    banner = PromoBanner.find_by(id: id) if referrer["utm_source"] == "akcatalyst" && id
    return render json: { recorded: false } unless banner && params[:device_id].present?

    shown_in = AppSource::APPS[referrer["utm_content"].to_s.to_sym]
    unless PromoEvent.install.exists?(promo_banner_id: banner.id, device_hash: device_hash)
      PromoEvent.create!(event_row(banner.id, "install", host_app: shown_in))
    end
    render json: { recorded: true }
  rescue ActiveRecord::RecordNotUnique
    render json: { recorded: true }
  end

  private

  attr_reader :current_app

  def require_app!
    key = request.headers["X-App-Key"].to_s
    @current_app = AppAuthSetting.active.find_by(client_key: key) if key.present?
    render_error("unknown_app", "Missing or invalid X-App-Key header.", :unauthorized) unless @current_app
  end

  def host_app_value = AppSource::APPS.fetch(current_app.app_name.to_sym)

  def platform = params[:platform].to_s.downcase.presence_in(%w[android ios])

  def lang = params[:lang].to_s == "hi" ? "hi" : "en"

  def installed_packages = params[:installed].to_s.split(",").map(&:strip).reject(&:blank?).first(50)

  # Raw id from the app; without one (a link opened in a browser) the IP stands in.
  def device_hash
    @device_hash ||= PromoEvent.hash_device(params[:device_id].presence&.to_s&.first(100) || "ip:#{request.remote_ip}")
  end

  def event_row(banner_id, kind, created_at: Time.current, host_app: host_app_value)
    {
      promo_banner_id: banner_id, kind: PromoEvent.kinds.fetch(kind), host_app: host_app,
      platform: PromoEvent.platforms[platform] || 0, device_hash: device_hash,
      app_version: params[:app_version].to_s.first(30).presence, created_at: created_at
    }
  end

  # Backup for the phone's own rules, from what this device sent us: daily and total
  # limits, minutes between showings, and the hide-after-close / hide-after-tap times.
  def drop_capped(banners)
    ids = banners.map(&:id)
    mine = PromoEvent.where(promo_banner_id: ids, device_hash: device_hash)
    today = mine.view.where(created_at: Time.current.beginning_of_day..).group(:promo_banner_id).count
    ever = banners.any?(&:max_total) ? mine.view.group(:promo_banner_id).count : {}
    last = mine.where(kind: %i[view click close]).group(:promo_banner_id, :kind).maximum(:created_at)
    now = Time.current
    recent = ->(b, kind, seconds) { (at = last[[b.id, kind]]) && seconds.positive? && at > now - seconds }

    banners.reject do |b|
      (b.max_per_day.positive? && today.fetch(b.id, 0) >= b.max_per_day) ||
        (b.max_total && ever.fetch(b.id, 0) >= b.max_total) ||
        recent.(b, "view", b.min_gap_minutes.minutes) ||
        recent.(b, "close", b.hide_after_close_hours.hours) ||
        recent.(b, "click", b.hide_after_click_hours.hours)
    end
  end

  def banner_json(b)
    store_platform = platform || (b.platform_ios? || b.app.android_url.blank? ? "ios" : "android")
    {
      id: b.id,
      placements: b.placements,
      priority: b.priority,
      ends_at: b.ends_at&.iso8601,
      media: { type: b.media_type, url: b.versioned(b.media_url), poster_url: b.versioned(b.poster_url) },
      title: b.text(:title, lang),
      body: b.text(:body, lang),
      cta: b.cta(lang),
      # "store" or "whatsapp_channel": what go_url / store_url open.
      link_type: b.link_type,
      app: {
        name: b.app.name,
        logo_url: b.app.logo_url,
        android_package: b.android_package,
        store_url: b.store_url(store_platform, current_app.app_name)
      },
      go_url: go_api_v1_promo_url(b, from: current_app.app_name, platform: store_platform),
      frequency: {
        max_per_day: b.max_per_day,
        max_total: b.max_total,
        min_gap_minutes: b.min_gap_minutes,
        min_app_opens: b.min_app_opens,
        hide_after_close_hours: b.hide_after_close_hours,
        hide_after_click_hours: b.hide_after_click_hours,
        hide_if_installed: b.hide_if_installed
      }
    }
  end

  def render_error(code, message, status)
    render json: { error: { code: code, message: message } }, status: status
  end
end
