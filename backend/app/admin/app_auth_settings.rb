ActiveAdmin.register AppAuthSetting do
  menu label: "App Login Settings", priority: 4
  actions :all, except: :destroy

  permit_params :app_name, :display_name, :email_otp_enabled, :whatsapp_otp_enabled,
                :active, :logo_url, :aisensy_campaign_name

  config.filters = false
  config.sort_order = "app_name_asc"

  index title: "App Login Settings" do
    column("App") { |s| link_to s.display_name, admin_app_auth_setting_path(s) }
    column("Enum") { |s| code s.app_name }
    column("Email OTP") { |s| status_tag(s.email_otp_enabled? ? "On" : "Off", class: s.email_otp_enabled? ? "yes" : "no") }
    column("WhatsApp OTP") { |s| status_tag(s.whatsapp_otp_enabled? ? "On" : "Off", class: s.whatsapp_otp_enabled? ? "yes" : "no") }
    column :active
    column("Users") { |s| AppUser.where(app_name: s.app_name).count }
    column("X-App-Key") { |s| code s.client_key }
    actions
  end

  form do |f|
    f.inputs "App" do
      if f.object.new_record?
        f.input :app_name, as: :select, collection: AppSource.options_for_select,
                           hint: "To add a new app, first add it to AppSource::APPS in app/models/concerns/app_source.rb"
      end
      f.input :display_name, hint: "Shown in OTP emails, e.g. \"Mehndi Design\""
      f.input :logo_url, hint: "Optional, shown in OTP emails"
      f.input :active, hint: "Turn off to reject all logins from this app"
    end

    f.inputs "Login options shown in the app" do
      f.input :email_otp_enabled, label: "Email OTP"
      f.input :whatsapp_otp_enabled, label: "WhatsApp OTP (AiSensy)"
      f.input :aisensy_campaign_name, label: "AiSensy campaign name",
                                      hint: "Live API campaign using your authentication template. Blank = AISENSY_CAMPAIGN_NAME."
    end
    f.actions
  end

  show do
    attributes_table do
      row("App") { |s| AppSource.label(s.app_name) }
      row :display_name
      row("X-App-Key") { |s| code s.client_key }
      row("Login methods") { |s| s.login_methods.map(&:titleize).join(", ").presence || "None (app can't log in)" }
      row :aisensy_campaign_name
      row :logo_url
      row :active
      row("Users") { |s| link_to AppUser.where(app_name: s.app_name).count, admin_app_users_path(q: { app_name_eq: AppSource::APPS[s.app_name.to_sym] }) }
      row("OTPs sent today") { |s| LoginOtp.where(app_name: s.app_name).since(Time.current.beginning_of_day).group(:channel).count.map { |k, v| "#{k}: #{v}" }.join(", ").presence || 0 }
      row :updated_at
    end
  end

  action_item :regenerate_key, only: :show do
    link_to "Regenerate X-App-Key", regenerate_key_admin_app_auth_setting_path(resource), method: :put,
            data: { confirm: "The current app build will stop working until you ship the new key. Continue?" }
  end

  member_action :regenerate_key, method: :put do
    resource.regenerate_client_key!
    redirect_to resource_path, notice: "New key created. Update it in the app."
  end
end
