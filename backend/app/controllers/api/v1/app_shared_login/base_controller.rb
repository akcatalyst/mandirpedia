# Parent of every app_shared_login endpoint. See README.md in this folder.
#
# Every request must send X-App-Key. The key is not a secret (it ships inside
# the app); it only tells us which app is calling.
class Api::V1::AppSharedLogin::BaseController < Api::V1::BaseController
  include RequestLimits

  # Per IP address. Each endpoint is counted separately.
  limit_requests to: 120, within: 1.minute, name: "login-api"

  before_action :require_app!

  private

  attr_reader :current_app, :current_membership

  def require_app!
    key = request.headers["X-App-Key"].to_s
    @current_app = AppAuthSetting.active.find_by(client_key: key) if key.present?
    render_error("unknown_app", "Missing or invalid X-App-Key header.", :unauthorized) unless @current_app
  end

  # Needs a valid token AND an unblocked membership in the calling app.
  def require_login!
    user = warden.authenticate(scope: :user)
    return render_error("unauthorized", "Please log in again.", :unauthorized) unless user

    @current_membership = user.app_users.find_by(app_name: current_app.app_name)
    if @current_membership.nil?
      render_error("not_a_member", "Please log in to this app first.", :forbidden)
    elsif @current_membership.blocked?
      render_error("blocked", "Your account is blocked in this app. Please contact support.", :forbidden)
    end
  end

  def login_user
    current_membership.user
  end

  def render_error(code, message, status, extra = {})
    render json: { error: { code: code, message: message }.merge(extra) }, status: status
  end

  def user_json(user)
    {
      id: user.uuid || user.reload.uuid, # never the row number
      name: user.name,
      email: user.email,
      phone: user.phone,
      signup_app: user.signup_app,
      apps: user.app_users.order(:app_name).map(&:app_name)
    }
  end
end
