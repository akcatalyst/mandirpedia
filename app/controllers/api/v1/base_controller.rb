class Api::V1::BaseController < ActionController::API
  # This controller serves as the base for all API controllers.
  # ActionController::API is a lightweight version of ActionController::Base
  # It skips session management, cookies, and CSRF protection, which are not needed for APIs.
  
  respond_to :json
end
