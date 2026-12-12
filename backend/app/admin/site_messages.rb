ActiveAdmin.register SiteMessage do
  menu priority: 4, label: "Site Messages"
  actions :index, :show, :edit, :update, :destroy

  permit_params :status

  scope :all, default: true
  SiteMessage.statuses.each_key { |status| scope status.to_sym }

  filter :site, as: :select, collection: SiteMessage::SITES
  filter :category, as: :select, collection: SiteMessage::CATEGORIES
  filter :full_name
  filter :email
  filter :phone
  filter :created_at

  index do
    selectable_column
    column("From") { |m| link_to m.full_name, admin_site_message_path(m) }
    column :email
    column :phone
    column :category
    column("Message") { |m| truncate(m.message, length: 80) }
    column("Emailed") { |m| m.emailed_at ? "Yes" : status_tag("Not sent", class: "warning") }
    column("Received", &:created_at)
    column("Status") { |m| status_tag m.status }
    actions
  end

  show do
    attributes_table do
      row :site
      row :full_name
      row(:email) { |m| mail_to m.email }
      row :phone
      row :category
      row(:message) { |m| simple_format(m.message) }
      row :page_url
      row :status
      row :emailed_at
      row :created_at
      row :user_agent
    end
  end

  form do |f|
    f.inputs do
      f.input :status, as: :select, collection: SiteMessage.statuses.keys, include_blank: false
    end
    f.actions
  end
end
