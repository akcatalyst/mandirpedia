class Api::V1::RegistrationsController < Devise::RegistrationsController
  wrap_parameters format: []
  skip_before_action :verify_authenticity_token
  respond_to :json

  include RequestLimits
  include PublicUserJson
  limit_requests to: 20, within: 5.minutes, only: :create, name: "registrations"

  protected

  def resource_name
    :user
  end

  private

  def respond_with(resource, _opts = {})
    if resource.persisted?
      render json: {
        status: { code: 200, message: 'Signed up successfully.' },
        data: public_user_json(resource)
      }
    else
      render json: {
        status: { message: "User couldn't be created successfully. #{resource.errors.full_messages.to_sentence}" }
      }, status: :unprocessable_entity
    end
  end
end
