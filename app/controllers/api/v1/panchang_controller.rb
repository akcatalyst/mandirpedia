# app/controllers/api/v1/panchang_controller.rb
#
# Proxy controller — fetches EN + HI panchang in parallel (single round-trip to client),
# caches per city per day, and serves cities list from the upstream API.
#
require "net/http"
require "json"

class Api::V1::PanchangController < Api::V1::BaseController
  UPSTREAM_BASE = "https://cosmic-connect-ind.lovable.app/api/public".freeze
  PANCHANG_TTL  = 1.hour   # panchang changes daily, 1h is fine
  CITIES_TTL    = 24.hours  # city list is stable

  # GET /api/v1/panchang?city=Mumbai
  # Returns { en: {...}, hi: {...} } — both languages in one response
  def index
    city = params[:city].presence || "Indore"
    cache_key = "panchang/#{city.downcase.parameterize}/#{Date.today}"

    result = Rails.cache.fetch(cache_key, expires_in: PANCHANG_TTL) do
      fetch_bilingual(city)
    end

    if result
      render json: result, status: :ok
    else
      render json: { error: "Failed to fetch panchang for #{city}" }, status: :bad_gateway
    end
  rescue StandardError => e
    Rails.logger.error "[PanchangController#index] #{e.class}: #{e.message}"
    render json: { error: "Server error" }, status: :internal_server_error
  end

  # GET /api/v1/cities
  # Returns the full city list from upstream, cached 24h
  def cities
    cache_key = "panchang/cities"

    result = Rails.cache.fetch(cache_key, expires_in: CITIES_TTL) do
      fetch_upstream("#{UPSTREAM_BASE}/cities")
    end

    if result
      render json: result, status: :ok
    else
      render json: { error: "Failed to fetch city list" }, status: :bad_gateway
    end
  rescue StandardError => e
    Rails.logger.error "[PanchangController#cities] #{e.class}: #{e.message}"
    render json: { error: "Server error" }, status: :internal_server_error
  end

  private

  # Fetch EN and HI in parallel using threads — 2x faster than sequential
  def fetch_bilingual(city)
    en_data = nil
    hi_data = nil
    en_url = "#{UPSTREAM_BASE}/panchang?city=#{URI.encode_www_form_component(city)}&lang=en"
    hi_url = "#{UPSTREAM_BASE}/panchang?city=#{URI.encode_www_form_component(city)}&lang=hi"

    en_thread = Thread.new { en_data = fetch_upstream(en_url) }
    hi_thread = Thread.new { hi_data = fetch_upstream(hi_url) }

    en_thread.join
    hi_thread.join

    return nil unless en_data

    # Merge: main body is English, Hindi names are merged as _hi suffix
    merge_bilingual(en_data, hi_data)
  end

  # Deep-merge Hindi names into English response as name_hi fields
  def merge_bilingual(en, hi)
    return en unless hi

    p_en = en["panchang"] || {}
    p_hi = hi["panchang"] || {}

    en["panchang"] = p_en.merge(
      "vara_hi"       => p_hi["vara"],
      "paksha_hi"     => p_hi["paksha"],
      "tithi"         => p_en["tithi"]&.merge("name_hi" => p_hi.dig("tithi", "name")),
      "nakshatra"     => p_en["nakshatra"]&.merge(
        "name_hi" => p_hi.dig("nakshatra", "name"),
        "lord_hi" => p_hi.dig("nakshatra", "lord")
      ),
      "yoga"          => p_en["yoga"]&.merge("name_hi" => p_hi.dig("yoga", "name")),
      "karana"        => p_en["karana"]&.merge("name_hi" => p_hi.dig("karana", "name")),
      "sun_rashi"     => p_en["sun_rashi"]&.merge("name_hi" => p_hi.dig("sun_rashi", "name")),
      "moon_rashi"    => p_en["moon_rashi"]&.merge("name_hi" => p_hi.dig("moon_rashi", "name"))
    )

    # Merge chogadhiya Hindi names slot-by-slot
    if en["chogadiya"] && hi["chogadiya"]
      %w[day night].each do |period|
        en_slots = en["chogadiya"][period] || []
        hi_slots = hi["chogadiya"][period] || []
        en["chogadiya"][period] = en_slots.each_with_index.map do |slot, i|
          slot.merge("name_hi" => hi_slots.dig(i, "name"))
        end
      end
    end

    en
  end

  def fetch_upstream(url)
    uri = URI(url)
    response = Net::HTTP.start(uri.host, uri.port,
                               use_ssl: uri.scheme == "https",
                               read_timeout: 8,
                               open_timeout: 4) do |http|
      req = Net::HTTP::Get.new(uri)
      req["Accept"]     = "application/json"
      req["User-Agent"] = "Mandirpedia/1.0"
      http.request(req)
    end

    return nil unless response.is_a?(Net::HTTPSuccess)

    JSON.parse(response.body)
  rescue Net::OpenTimeout, Net::ReadTimeout => e
    Rails.logger.warn "[Panchang] Timeout #{url}: #{e.message}"
    nil
  rescue JSON::ParserError => e
    Rails.logger.error "[Panchang] JSON parse error: #{e.message}"
    nil
  end
end
