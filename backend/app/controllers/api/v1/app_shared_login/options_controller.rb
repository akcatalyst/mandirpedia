# GET /api/v1/app_shared_login/options → which login buttons this app shows
class Api::V1::AppSharedLogin::OptionsController < Api::V1::AppSharedLogin::BaseController
  def show
    render json: {
      app: current_app.app_name,
      name: current_app.display_name,
      logo_url: current_app.logo_url,
      login_methods: current_app.login_methods
    }
  end
end
