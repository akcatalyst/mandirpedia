# Identifies which of our apps is calling, from the X-App-Key header.
# The key is not a secret (it ships inside the app); it tells us which app's
# login settings to use and which app a user belongs to.
module AppClient
  extend ActiveSupport::Concern

  private

  def require_app_client!
    key = request.headers["X-App-Key"].to_s
    @current_app_setting = AppAuthSetting.active.find_by(client_key: key) if key.present?
    return if @current_app_setting

    render json: { error: { code: "unknown_app", message: "Missing or invalid X-App-Key header." } },
           status: :unauthorized
  end

  def current_app_setting
    @current_app_setting
  end
end
