ActiveAdmin.register SharePage do
  PLATFORM_ICON_URLS = {
    "linkedin" => "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/linkedin.svg",
    "instagram" => "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/instagram.svg",
    "whatsapp" => "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/whatsapp.svg",
    "youtube" => "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/youtube.svg",
    "website" => "https://api.iconify.design/mdi/web.svg",
    "blog" => "https://api.iconify.design/mdi/post.svg",
    "qr" => "https://api.iconify.design/mdi/qrcode.svg",
    "other" => "https://api.iconify.design/mdi/link-variant.svg"
  }.freeze

  permit_params :name, :title, :subtitle, :hero_image_url, :logo_url, :cta_text,
                :campaign_id, :platform, :referral_code, :active,
                :utm_source, :utm_medium, :utm_campaign, :utm_content, :utm_term,
                share_page_apps_attributes: [:id, :app_id, :position, :visible,
                                             :custom_title, :custom_description,
                                             :custom_cta_text, :_destroy]

  index do
    selectable_column
    id_column
    column :name
    column :campaign
    column("Platform") do |sp|
      icon_url = PLATFORM_ICON_URLS[sp.platform]
      raw(
        (icon_url ? image_tag(icon_url, size: "16x16", style: "vertical-align:middle;margin-right:6px;") : "") +
        (sp.platform.presence || "—").to_s.titleize
      )
    end
    column("Apps") { |sp| sp.apps.count }
    column("Public URL") { |sp| link_to sp.public_url, sp.public_url, target: "_blank" }
    column("Views") { |sp| sp.page_views }
    column("Unique Visitors") { |sp| sp.unique_visitors }
    column("App Clicks") { |sp| sp.app_click_count }
    column :active
    column :created_at
    actions defaults: true do |sp|
      item raw(image_tag("https://api.iconify.design/mdi/chart-line.svg", size: "14x14", style: "vertical-align:middle;margin-right:4px;") + "Analytics"), analytics_admin_share_page_path(sp)
      item raw(image_tag("https://api.iconify.design/mdi/qrcode.svg", size: "14x14", style: "vertical-align:middle;margin-right:4px;") + "QR Code"), qr_code_admin_share_page_path(sp)
      item raw(image_tag("https://api.iconify.design/mdi/content-copy.svg", size: "14x14", style: "vertical-align:middle;margin-right:4px;") + "Duplicate"), duplicate_admin_share_page_path(sp), method: :post
    end
  end

  filter :name
  filter :campaign
  filter :platform, as: :select, collection: SharePage::PLATFORMS
  filter :referral_code
  filter :active

  form do |f|
    f.inputs "Share Page" do
      f.input :name, label: "Internal Name", hint: "e.g. September LinkedIn Apps"
      f.input :title
      f.input :subtitle
      f.input :hero_image_url, label: "Hero Image/Banner URL"
      f.input :logo_url
      f.input :cta_text, label: "Default CTA text"
    end

    f.inputs "Campaign & Attribution" do
      f.input :campaign
      f.input :platform, as: :select, collection: SharePage::PLATFORMS, include_blank: true
      f.input :referral_code
      f.input :utm_source
      f.input :utm_medium
      f.input :utm_campaign
      f.input :utm_content
      f.input :utm_term
    end

    f.inputs "Status" do
      f.input :active
    end

    f.has_many :share_page_apps, heading: "Apps on this Page", allow_destroy: true,
                                  sortable: :position, sortable_start: 0,
                                  new_record: "Add App" do |a|
      a.input :app, include_blank: false
      a.input :visible
      a.input :custom_title, label: "Custom title (optional override)"
      a.input :custom_description, label: "Custom description (optional override)"
      a.input :custom_cta_text, label: "Custom CTA text (optional override)"
    end

    f.actions
  end

  show do
    attributes_table do
      row :id
      row :name
      row :token
      row("Public URL") { |sp| link_to sp.public_url, sp.public_url, target: "_blank" }
      row :title
      row :subtitle
      row :hero_image_url
      row :logo_url
      row :cta_text
      row :campaign
      row("Platform") do |sp|
        icon_url = PLATFORM_ICON_URLS[sp.platform]
        raw(
          (icon_url ? image_tag(icon_url, size: "18x18", style: "vertical-align:middle;margin-right:6px;") : "") +
          (sp.platform.presence || "—").to_s.titleize
        )
      end
      row :referral_code
      row :utm_source
      row :utm_medium
      row :utm_campaign
      row :utm_content
      row :utm_term
      row :active
      row :created_at
      row :updated_at
    end

    panel "Apps on this Page" do
      table_for share_page.share_page_apps.includes(:app).order(:position) do
        column("Position") { |spa| spa.position }
        column("App") { |spa| link_to spa.app.name, admin_app_path(spa.app) }
        column("Display Title") { |spa| spa.display_title }
        column("Visible") { |spa| spa.visible }
        column("Clicks") { |spa| spa.clicks.human.count }
      end
    end

    panel "Quick Actions" do
      div do
        link_to "View Analytics", analytics_admin_share_page_path(share_page), class: "button"
        text_node "  "
        link_to "QR Code", qr_code_admin_share_page_path(share_page), class: "button"
        text_node "  "
        link_to "Duplicate", duplicate_admin_share_page_path(share_page), method: :post, class: "button"
        text_node "  "
        link_to "Open Page", share_page.public_url, target: "_blank", class: "button"
      end
    end
  end

  member_action :duplicate, method: :post do
    original = resource
    copy = original.dup
    copy.name = "#{original.name} (Copy)"
    copy.token = nil # forces a fresh token to be generated
    copy.save!

    original.share_page_apps.order(:position).each do |spa|
      copy.share_page_apps.create!(
        app_id: spa.app_id,
        position: spa.position,
        visible: spa.visible,
        custom_title: spa.custom_title,
        custom_description: spa.custom_description,
        custom_cta_text: spa.custom_cta_text
      )
    end

    redirect_to edit_admin_share_page_path(copy), notice: "Duplicated as \"#{copy.name}\". Update it and publish."
  end

  member_action :qr_code, method: :get do
    require "rqrcode"
    qr = RQRCode::QRCode.new(resource.public_url)
    png = qr.as_png(size: 480, border_modules: 2)
    send_data png.to_s, type: "image/png", disposition: "inline", filename: "#{resource.token}-qr.png"
  end

  member_action :analytics, method: :get do
    render "admin/share_pages/analytics"
  end

  action_item :toggle_status, only: :show do
    link_to(resource.active? ? "Deactivate" : "Activate",
            toggle_status_admin_share_page_path(resource), method: :post)
  end

  member_action :toggle_status, method: :post do
    resource.update!(active: !resource.active?)
    redirect_to admin_share_page_path(resource), notice: "Share Page is now #{resource.active? ? 'active' : 'inactive'}."
  end
end
