# POST /api/v1/app_shared_login/otp/request  { method, identifier }
# POST /api/v1/app_shared_login/otp/verify   { method, identifier, code } → token
class Api::V1::AppSharedLogin::OtpController < Api::V1::AppSharedLogin::BaseController
  rescue_from ::AppSharedLogin::OtpLogin::Error, with: :render_otp_error

  # Guessing codes for many accounts from one IP address.
  limit_requests to: 30, within: 10.minutes, only: :verify, name: "otp-verify"

  # Not named `request`: that would override the controller's own `request`.
  def request_code
    result = otp_login.request_code(method: params[:method], identifier: params[:identifier])
    render json: { status: "sent", method: params[:method] }.merge(result)
  end

  def verify
    user = otp_login.verify(method: params[:method], identifier: params[:identifier], code: params[:code])
    token, = Warden::JWTAuth::UserEncoder.new.call(user, :user, nil)
    render json: { token: token, user: user_json(user) }
  end

  private

  def otp_login
    ::AppSharedLogin::OtpLogin.new(app_setting: current_app, ip: request.remote_ip)
  end

  def render_otp_error(error)
    response.set_header("Retry-After", error.retry_after.to_s) if error.retry_after
    render_error(error.code, error.message, error.status, { retry_after: error.retry_after }.compact)
  end
end
