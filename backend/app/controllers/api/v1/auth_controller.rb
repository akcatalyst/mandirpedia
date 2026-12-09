# OTP login shared by all our apps. Every request needs the X-App-Key header.
#
#   GET  /api/v1/auth/options      → which login methods this app shows
#   POST /api/v1/auth/otp/request  { method: "email"|"whatsapp", identifier }
#   POST /api/v1/auth/otp/verify   { method, identifier, code } → JWT
#   GET  /api/v1/me                (Authorization: Bearer <token>)
class Api::V1::AuthController < Api::V1::BaseController
  include AppClient

  before_action :require_app_client!
  before_action :authenticate_user!, only: :me

  rescue_from OtpLogin::Error, with: :render_otp_error

  def options
    render json: {
      app: current_app_setting.app_name,
      name: current_app_setting.display_name,
      logo_url: current_app_setting.logo_url,
      login_methods: current_app_setting.login_methods
    }
  end

  def request_otp
    result = otp_login.request_code(method: params[:method], identifier: params[:identifier])
    render json: { status: "sent", method: params[:method] }.merge(result)
  end

  def verify_otp
    user = otp_login.verify(method: params[:method], identifier: params[:identifier], code: params[:code])
    token, = Warden::JWTAuth::UserEncoder.new.call(user, :user, nil)

    response.set_header("Authorization", "Bearer #{token}")
    render json: { token: token, user: user_json(user) }
  end

  def me
    membership = current_user.app_users.find_by(app_name: current_app_setting.app_name)
    if membership&.blocked?
      return render json: { error: { code: "blocked", message: "Your account is blocked in this app." } },
                    status: :forbidden
    end

    render json: { user: user_json(current_user) }
  end

  private

  def otp_login
    OtpLogin.new(app_setting: current_app_setting, ip: request.remote_ip)
  end

  def user_json(user)
    {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      signup_app: user.signup_app,
      apps: user.app_users.map(&:app_name)
    }
  end

  def render_otp_error(error)
    response.set_header("Retry-After", error.retry_after.to_s) if error.retry_after
    body = { code: error.code, message: error.message }
    body[:retry_after] = error.retry_after if error.retry_after
    render json: { error: body }, status: error.status
  end
end
