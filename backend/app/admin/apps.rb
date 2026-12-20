ActiveAdmin.register App do
  permit_params :name, :slug, :category, :short_description, :full_description,
                :logo_url, :website_url, :android_url, :ios_url, :other_url, :whatsapp_channel_url,
                :active, :featured, :display_order, :images_text

  index do
    selectable_column
    id_column
    column :logo_url do |app|
      image_tag(app.logo_url, size: "40x40") if app.logo_url.present?
    end
    column :name
    column :category
    column :active
    column :featured
    column("WhatsApp") do |app|
      next unless app.whatsapp_channel_url.present?
      link_to(image_tag("https://api.iconify.design/logos/whatsapp-icon.svg", alt: "WhatsApp", size: "20x20", style: "vertical-align:middle;"), app.whatsapp_channel_url, target: "_blank", rel: "noopener", title: "WhatsApp Channel")
    end
    column :display_order
    column :share_pages do |app|
      app.share_pages.count
    end
    column :created_at
    actions
  end

  filter :name
  filter :category
  filter :active
  filter :featured

  form do |f|
    f.inputs "App Details" do
      f.input :name
      f.input :slug, hint: "Leave blank to auto-generate from the name"
      f.input :category
      f.input :short_description
      f.input :full_description
      f.input :logo_url, label: "Logo/Icon URL"
      f.input :images_text, as: :text, label: "Images/Screenshots", input_html: { rows: 4 },
                             hint: "One image URL per line"
    end

    f.inputs "Destinations" do
      f.input :website_url
      f.input :android_url, label: "Google Play URL"
      f.input :ios_url, label: "App Store URL"
      f.input :other_url, label: "Other destination URL"
      f.input :whatsapp_channel_url,
              label: raw(image_tag("https://api.iconify.design/logos/whatsapp-icon.svg", alt: "WhatsApp", size: "16x16", style: "vertical-align:middle;margin-right:6px;") + "WhatsApp Channel URL"),
              placeholder: "https://whatsapp.com/channel/0029Va...",
              hint: "Optional. Adds a \"Join WhatsApp Channel\" button to this app on Share Pages. In WhatsApp: Updates > your channel > Channel link."
    end

    f.inputs "Visibility" do
      f.input :active
      f.input :featured
      f.input :display_order
    end

    f.actions
  end

  show do
    attributes_table do
      row :id
      row :name
      row :slug
      row :category
      row :short_description
      row :full_description
      row :logo_url do |app|
        image_tag(app.logo_url) if app.logo_url.present?
      end
      row :images
      row :website_url
      row("Android URL") do |app|
        next unless app.android_url.present?
        raw(image_tag("https://api.iconify.design/logos/google-play-icon.svg", size: "16x16", style: "vertical-align:middle;margin-right:6px;") + link_to(app.android_url, app.android_url, target: "_blank"))
      end
      row("iOS URL") do |app|
        next unless app.ios_url.present?
        raw(image_tag("https://api.iconify.design/logos/apple-app-store.svg", size: "16x16", style: "vertical-align:middle;margin-right:6px;") + link_to(app.ios_url, app.ios_url, target: "_blank"))
      end
      row :other_url
      row("WhatsApp Channel") do |app|
        next unless app.whatsapp_channel_url.present?
        raw(image_tag("https://api.iconify.design/logos/whatsapp-icon.svg", alt: "WhatsApp", size: "16x16", style: "vertical-align:middle;margin-right:6px;") + link_to(app.whatsapp_channel_url, app.whatsapp_channel_url, target: "_blank", rel: "noopener"))
      end
      row :active
      row :featured
      row :display_order
      row :created_at
      row :updated_at
    end

    panel "Used on Share Pages" do
      table_for app.share_page_apps.includes(:share_page) do
        column("Share Page") { |spa| link_to spa.share_page.name, admin_share_page_path(spa.share_page) }
        column("Position") { |spa| spa.position }
        column("Visible") { |spa| spa.visible }
        column("Clicks") { |spa| spa.clicks.human.count }
      end
    end
  end
end
