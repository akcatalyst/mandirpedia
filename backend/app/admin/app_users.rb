ActiveAdmin.register AppUser do
  menu label: "App Users", priority: 3
  actions :index, :show

  includes :user

  scope :all, default: true
  AppSource::APPS.each_key do |app_key|
    scope(AppSource.label(app_key)) { |memberships| memberships.where(app_name: app_key) }
  end

  index do
    selectable_column
    id_column
    column("User") { |m| link_to m.user.display_name, admin_user_path(m.user) }
    column("App") { |m| AppSource.label(m.app_name) }
    column("Status") { |m| status_tag(m.status, class: m.blocked? ? "no" : "yes") }
    column("Logins", :sign_in_count)
    column("Last login", :last_sign_in_at)
    column("Method") { |m| m.last_sign_in_method&.titleize }
    column("Joined", :created_at)
    actions
  end

  filter :app_name, as: :select, collection: -> { AppSource.options_for_select }
  filter :status, as: :select, collection: -> { AppUser.statuses.map { |k, v| [k.titleize, v] } }
  filter :last_sign_in_method, as: :select, label: "Login method",
                               collection: -> { AppSource.method_options_for_select }
  filter :last_sign_in_at
  filter :created_at

  show do
    attributes_table do
      row("User") { |m| link_to m.user.display_name, admin_user_path(m.user) }
      row("App") { |m| AppSource.label(m.app_name) }
      row("Status") { |m| status_tag(m.status, class: m.blocked? ? "no" : "yes") }
      row :sign_in_count
      row :last_sign_in_at
      row("Last method") { |m| m.last_sign_in_method&.titleize }
      row :created_at
    end
  end

  action_item :block, only: :show, if: proc { resource.active? } do
    link_to "Block in this app", block_admin_app_user_path(resource), method: :put,
            data: { confirm: "Block this user in #{AppSource.label(resource.app_name)}? Other apps are not affected." }
  end

  action_item :unblock, only: :show, if: proc { resource.blocked? } do
    link_to "Unblock", unblock_admin_app_user_path(resource), method: :put
  end

  member_action :block, method: :put do
    resource.blocked!
    redirect_to resource_path, notice: "User blocked in #{AppSource.label(resource.app_name)}."
  end

  member_action :unblock, method: :put do
    resource.active!
    redirect_to resource_path, notice: "User unblocked."
  end

  batch_action :block, confirm: "Block the selected users in their app?" do |ids|
    AppUser.where(id: ids).update_all(status: AppUser.statuses[:blocked], updated_at: Time.current)
    redirect_to collection_path, notice: "#{ids.size} blocked."
  end

  batch_action :unblock do |ids|
    AppUser.where(id: ids).update_all(status: AppUser.statuses[:active], updated_at: Time.current)
    redirect_to collection_path, notice: "#{ids.size} unblocked."
  end
end
