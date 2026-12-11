class Api::V1::SessionsController < Devise::SessionsController
  wrap_parameters format: []
  skip_before_action :verify_authenticity_token
  respond_to :json

  include RequestLimits
  include PublicUserJson
  limit_requests to: 20, within: 5.minutes, only: :create, name: "sessions"

  # Devise only looks for a session here, so read the token before logging out.
  prepend_before_action -> { warden.authenticate(scope: :user) }, only: :destroy

  protected

  def resource_name
    :user
  end

  private

  def respond_with(resource, _opts = {})
    render json: {
      status: { code: 200, message: 'Logged in successfully.' },
      data: public_user_json(resource)
    }
  end

  def respond_to_on_destroy(non_navigational_status: :no_content)
    if non_navigational_status != :unauthorized
      render json: {
        status: 200,
        message: 'Logged out successfully.'
      }, status: :ok
    else
      render json: {
        status: 401,
        message: "Couldn't find an active session."
      }, status: :unauthorized
    end
  end
end
