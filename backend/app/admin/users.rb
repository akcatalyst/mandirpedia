ActiveAdmin.register User do
  permit_params :email, :phone, :name, :password, :password_confirmation

  includes :app_users

  scope :all, default: true
  AppSource::APPS.each_key do |app_key|
    scope(AppSource.label(app_key)) { |users| users.where(id: AppUser.where(app_name: app_key).select(:user_id)) }
  end

  index do
    selectable_column
    id_column
    column :name
    column :email
    column(:phone) { |user| "+#{user.phone}" if user.phone.present? }
    column("Signed up from") { |user| AppSource.label(user.signup_app) }
    column("Apps") do |user|
      safe_join(user.app_users.map do |membership|
        status_tag(AppSource.label(membership.app_name), class: membership.blocked? ? "no" : "yes")
      end, " ")
    end
    column :role
    column :created_at
    actions
  end

  filter :email
  filter :phone
  filter :name
  filter :signup_app, as: :select, collection: -> { AppSource.options_for_select }
  filter :role, as: :select, collection: -> { User.roles.map { |k, v| [k.titleize, v] } }
  filter :created_at

  form do |f|
    f.inputs do
      f.input :name
      f.input :email
      f.input :phone, hint: "Digits with country code, e.g. 919876543210"
      f.input :password
      f.input :password_confirmation
    end
    f.actions
  end

  show do
    attributes_table do
      row :id
      row :name
      row :email
      row(:phone) { |user| "+#{user.phone}" if user.phone.present? }
      row("Signed up from") { |user| AppSource.label(user.signup_app) }
      row :role
      row :created_at
      row :updated_at
    end

    panel "Apps this user uses" do
      table_for user.app_users.order(:app_name) do
        column("App") { |m| AppSource.label(m.app_name) }
        column("Status") { |m| status_tag(m.status, class: m.blocked? ? "no" : "yes") }
        column("Logins") { |m| m.sign_in_count }
        column("Last login") { |m| m.last_sign_in_at }
        column("Last method") { |m| m.last_sign_in_method&.titleize }
        column("") { |m| link_to "Manage", admin_app_user_path(m) }
      end
    end
  end

  controller do
    # Keep the current password when the password fields are left blank.
    def update
      if params[:user][:password].blank? && params[:user][:password_confirmation].blank?
        params[:user].delete(:password)
        params[:user].delete(:password_confirmation)
      end
      super
    end
  end
end
