class Api::V1::SessionsController < Devise::SessionsController
  wrap_parameters format: []
  skip_before_action :verify_authenticity_token
  respond_to :json

  protected

  def resource_name
    :user
  end

  private

  def respond_with(resource, _opts = {})
    render json: {
      status: { code: 200, message: 'Logged in successfully.' },
      data: resource.as_json(except: [:jti, :password_digest])
    }
  end

  def respond_to_on_destroy
    if current_user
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
