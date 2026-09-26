ActiveAdmin.register Campaign do
  permit_params :name, :slug, :description, :active

  index do
    selectable_column
    id_column
    column :name
    column "Share Pages" do |c|
      c.share_pages.count
    end
    column "Page Views" do |c|
      Visit.where(share_page_id: c.share_page_ids, is_bot: false).count
    end
    column "App Clicks" do |c|
      Click.human.where(share_page_id: c.share_page_ids).count
    end
    column :active
    column :created_at
    actions
  end

  filter :name
  filter :active

  form do |f|
    f.inputs do
      f.input :name
      f.input :slug, hint: "Leave blank to auto-generate from the name"
      f.input :description
      f.input :active
    end
    f.actions
  end

  show do
    views = Visit.where(share_page_id: resource.share_page_ids, is_bot: false)
    clicks = Click.human.where(share_page_id: resource.share_page_ids)

    attributes_table do
      row :id
      row :name
      row :slug
      row :description
      row :active
      row :created_at
    end

    panel "Campaign Performance" do
      columns do
        column { div class: "aa-stat" do; strong "Page Views: "; span views.count; end }
        column { div class: "aa-stat" do; strong "Unique Visitors: "; span views.distinct.count(:visitor_id); end }
        column { div class: "aa-stat" do; strong "App Clicks: "; span clicks.count; end }
      end
    end

    panel "Share Pages in this Campaign" do
      table_for resource.share_pages do
        column("Name") { |sp| link_to sp.name, admin_share_page_path(sp) }
        column("Platform") { |sp| sp.platform }
        column("Apps") { |sp| sp.apps.count }
        column("Views") { |sp| sp.page_views }
        column("Clicks") { |sp| sp.app_click_count }
        column("Status") { |sp| status_tag(sp.active? ? "active" : "inactive") }
      end
    end
  end
end
