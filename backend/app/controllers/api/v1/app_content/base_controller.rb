# Public, read-only content for our apps. Guide: README.md in this folder.
class Api::V1::AppContent::BaseController < Api::V1::BaseController
  before_action :require_app!
  rescue_from ActiveRecord::RecordNotFound do
    render_error("not_found", "Not found.", :not_found)
  end

  private

  def require_app!
    return if AppSource::APPS.key?(params[:app_name].to_s.to_sym)

    render_error("unknown_app", "Unknown app. Use one of: #{AppSource::APPS.keys.join(', ')}.", :not_found)
  end

  def categories
    ::AppContent::Category.where(app_name: params[:app_name]).active
  end

  def items
    ::AppContent::Item.where(app_name: params[:app_name]).visible
  end

  def render_error(code, message, status)
    render json: { error: { code: code, message: message } }, status: status
  end
end
