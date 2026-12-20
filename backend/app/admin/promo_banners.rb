# Admin → Promo Banners: banners inside our apps that promote our other apps,
# with views, taps and installs. Guide: app/controllers/api/v1/promos/README.md
WHATSAPP_ICON = "https://api.iconify.design/logos/whatsapp-icon.svg" unless defined?(WHATSAPP_ICON)

ActiveAdmin.register PromoBanner do
  menu label: "Promo Banners", priority: 5
  config.sort_order = "priority_desc"
  includes :app

  permit_params :name, :app_id, :active, :link_type, :priority, :starts_at, :ends_at, :platform,
                :media, :media_url, :poster_url,
                :title_en, :title_hi, :body_en, :body_hi, :cta_en, :cta_hi,
                :max_per_day, :max_total, :min_gap_minutes, :min_app_opens,
                :hide_after_close_hours, :hide_after_click_hours, :hide_if_installed,
                placements: [], host_app_names: []

  scope :all, default: true
  scope("Live now") { |s| s.live }
  scope("Off") { |s| s.where(active: false) }

  filter :name
  filter :app, collection: -> { App.ordered.pluck(:name, :id) }
  filter :active
  filter :link_type, label: "Tap opens", as: :select, collection: -> { [["Store page", 0], ["WhatsApp Channel", 1]] }
  filter :platform, as: :select, collection: -> { PromoBanner.platforms.map { |k, v| [k.titleize, v] } }
  filter :created_at

  batch_action(:switch_on) do |ids|
    PromoBanner.where(id: ids).update_all(active: true, updated_at: Time.current)
    redirect_to collection_path, notice: "#{ids.size} switched on."
  end

  batch_action(:switch_off) do |ids|
    PromoBanner.where(id: ids).update_all(active: false, updated_at: Time.current)
    redirect_to collection_path, notice: "#{ids.size} switched off."
  end

  controller do
    helper_method :promo_totals

    # Last 30 days of numbers for the banners on this page, in one query.
    def promo_totals
      @promo_totals ||= PromoEvent.totals_by_banner(collection.map(&:id), since: 30.days.ago)
    end
  end

  index title: "Promo Banners" do
    selectable_column
    id_column
    column("Media") do |b|
      src = b.media_video? ? b.poster_url : b.media_url
      image_tag(src, height: 48, loading: "lazy", alt: "") if src.present?
    end
    column(:name) { |b| link_to b.name, admin_promo_banner_path(b) }
    column("Promotes") do |b|
      next b.app.name unless b.opens_whatsapp_channel?

      safe_join([image_tag(WHATSAPP_ICON, size: "16x16", alt: "WhatsApp Channel", title: "Opens the WhatsApp Channel",
                                          style: "vertical-align:middle;margin-right:6px;"), b.app.name])
    end
    column("Shown in") { |b| b.host_apps.empty? ? "All apps" : b.host_app_names.map { |n| AppSource.label(n) }.join(", ") }
    column("Where") { |b| b.placements.map(&:humanize).join(", ") }
    column("Live") { |b| status_tag(b.live? ? "live" : (b.active? ? "scheduled / ended" : "off"), class: b.live? ? "yes" : "no") }
    column(:priority)
    column("Views 30d") { |b| number_with_delimiter(promo_totals[b.id]["view"]) }
    column("Taps 30d") { |b| number_with_delimiter(promo_totals[b.id]["click"]) }
    column("Tap rate") { |b| v = promo_totals[b.id]["view"]; v.positive? ? number_to_percentage(100.0 * promo_totals[b.id]["click"] / v, precision: 1) : "–" }
    column("Installs 30d") { |b| number_with_delimiter(promo_totals[b.id]["install"]) }
    actions
  end

  form html: { multipart: true } do |f|
    f.semantic_errors
    f.inputs "Banner" do
      f.input :name, hint: "Only you see this"
      f.input :app, label: "App to promote", collection: App.ordered.pluck(:name, :id),
                    hint: "Store links, WhatsApp Channel link and logo come from Admin → Apps"
      f.input :link_type, as: :radio, label: "When tapped, open",
                          collection: [["The app's Play Store / App Store page", "store"],
                                       [safe_join([image_tag(WHATSAPP_ICON, size: "16x16", alt: "", style: "vertical-align:middle;margin:0 6px 0 2px;"),
                                                   "The app's WhatsApp Channel"]), "whatsapp_channel"]],
                          hint: "WhatsApp Channel: set the channel link on the app in Admin → Apps first. " \
                                "Pick \"Android and iOS\" below to reach everyone. These banners also show to people who already have the app."
      f.input :active, label: "Switched on"
      f.input :priority, hint: "Higher shows first when several banners fit"
      f.input :starts_at, as: :datetime_picker, hint: "Empty = from now"
      f.input :ends_at, as: :datetime_picker, hint: "Empty = no end"
    end
    f.inputs "Where it shows" do
      f.input :host_app_names, as: :check_boxes, label: "Show inside",
                               collection: AppSource::APPS.keys.map { |k| [AppSource.label(k), k.to_s] },
                               hint: "Tick none to show in every app. The promoted app never shows its own banner."
      f.input :placements, as: :check_boxes, collection: PromoBanner::PLACEMENTS.map { |k, label| [label, k] }
      f.input :platform, as: :select, include_blank: false,
                         collection: [["Android and iOS", "both"], ["Android only", "android"], ["iOS only", "ios"]]
    end
    f.inputs "Picture, GIF or video" do
      f.input :media, as: :file, label: "Upload",
                      hint: "JPG, PNG, WebP or GIF up to 2 MB, or MP4 up to 5 MB (15 seconds, no sound needed). " \
                            "#{'Leave empty to keep the current file.' if f.object.persisted?}"
      f.input :media_url, label: "Or link", hint: "Filled in for you when you upload"
      f.input :poster_url, label: "Video still (optional)", hint: "Shown while a video loads. Made for you for uploaded videos."
    end
    f.inputs "Text (optional, shown over or under the media)" do
      f.input :title_en, label: "Title (English)"
      f.input :title_hi, label: "Title (Hindi)"
      f.input :body_en, label: "Text (English)", input_html: { rows: 2 }
      f.input :body_hi, label: "Text (Hindi)", input_html: { rows: 2 }
      f.input :cta_en, label: "Button (English)", hint: "Empty = Install (or Join WhatsApp Channel)"
      f.input :cta_hi, label: "Button (Hindi)", hint: "Empty = इंस्टॉल करें (or व्हाट्सऐप चैनल से जुड़ें)"
    end
    f.inputs "How often" do
      f.input :max_per_day, label: "Most times a day, per person", hint: "0 = no daily limit"
      f.input :max_total, label: "Most times ever, per person", hint: "Empty = no limit"
      f.input :min_gap_minutes, label: "Minutes between showings", hint: "360 = every 6 hours at most"
      f.input :min_app_opens, label: "Start after this many app opens", hint: "0 = from the first open"
      f.input :hide_after_close_hours, label: "Hours hidden after closing it"
      f.input :hide_after_click_hours, label: "Hours hidden after tapping it"
      f.input :hide_if_installed, label: "Don't show to people who already have the app (Android)"
    end
    f.actions
  end

  show title: :name do
    events = resource.promo_events
    since = 30.days.ago
    totals = events.group(:kind).count
    columns do
      column do
        attributes_table do
          row("Media") do |b|
            if b.media_video?
              video_tag(b.media_url, poster: b.poster_url, controls: true, muted: true, style: "max-width: 320px;")
            else
              image_tag(b.media_url, style: "max-width: 320px;", alt: "")
            end
          end
          row("Promotes") { |b| link_to b.app.name, admin_app_path(b.app) }
          row("Tap opens") do |b|
            if b.opens_whatsapp_channel?
              safe_join([image_tag(WHATSAPP_ICON, size: "16x16", alt: "", style: "vertical-align:middle;margin-right:6px;"),
                         "WhatsApp Channel: ",
                         (link_to(b.app.whatsapp_channel_url, b.app.whatsapp_channel_url, target: "_blank", rel: "noopener") if b.app.whatsapp_channel_url.present?) || "no link set in Admin → Apps"])
            else
              "Store page"
            end
          end
          row("Live") { |b| b.live? ? "Yes" : "No" }
          row("Shown in") { |b| b.host_apps.empty? ? "All apps" : b.host_app_names.map { |n| AppSource.label(n) }.join(", ") }
          row("Where") { |b| b.placements.map { |p| PromoBanner::PLACEMENTS[p] }.join(", ") }
          row(:platform) { |b| b.platform.titleize }
          row :starts_at
          row :ends_at
          row :priority
          row("Title") { |b| [b.title_en, b.title_hi].compact.join(" / ") }
          row("Text") { |b| [b.body_en, b.body_hi].compact.join(" / ") }
          row("Button") { |b| [b.cta("en"), b.cta("hi")].join(" / ") }
          row("How often") do |b|
            ["#{b.max_per_day.zero? ? 'no daily limit' : "#{b.max_per_day}× a day"}",
             ("#{b.max_total}× ever" if b.max_total),
             "#{b.min_gap_minutes} min apart",
             ("after #{b.min_app_opens} app opens" if b.min_app_opens.positive?),
             "hidden #{b.hide_after_close_hours} h after close, #{b.hide_after_click_hours} h after tap",
             ("not shown if installed" if b.hide_if_installed?)].compact.join(" · ")
          end
          row("Play link with tracking") { |b| b.store_url("android", "hanuman_chalisa") if b.opens_store? && b.app.android_url.present? }
        end
      end
      column do
        panel "All time" do
          views = totals.fetch("view", 0)
          table_for [
            ["Views", views],
            ["People who saw it", events.view.distinct.count(:device_hash)],
            ["Taps", totals.fetch("click", 0)],
            ["Tap rate", views.positive? ? number_to_percentage(100.0 * totals.fetch("click", 0) / views, precision: 1) : "–"],
            ["Closed", totals.fetch("close", 0)],
            ["Installs (Android)", totals.fetch("install", 0)]
          ] do
            column("") { |row| row[0] }
            column("") { |row| row[1].is_a?(Integer) ? number_with_delimiter(row[1]) : row[1] }
          end
        end
        panel "By app it was shown in (all time)" do
          by_app = events.group(:host_app, :kind).count
          apps = by_app.keys.map(&:first).uniq
          table_for apps do
            column("App") { |n| n ? AppSource.label(AppSource::APPS.key(n)) : "Website / unknown" }
            %w[view click close install].each do |kind|
              column(kind.titleize.pluralize) { |n| number_with_delimiter(by_app.fetch([n, kind], 0)) }
            end
          end
        end
      end
    end
    panel "Last 30 days" do
      daily = events.where(created_at: since..).group("DATE(created_at)", :kind).count
      days = daily.keys.map(&:first).uniq.sort.reverse
      if days.empty?
        para "No activity yet."
      else
        table_for days do
          column("Day") { |d| d.strftime("%d %b %Y") }
          %w[view click close install].each do |kind|
            column(kind.titleize.pluralize) { |d| number_with_delimiter(daily.fetch([d, kind], 0)) }
          end
        end
      end
    end
  end
end
