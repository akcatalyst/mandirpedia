require "digest"

class Api::V1::InquiriesController < Api::V1::BaseController
  before_action :reject_spam
  before_action :enforce_rate_limit

  def create
    inquiry = Inquiry.new(inquiry_params.except(:consent, :website))
    inquiry.consent_accepted_at = Time.current if truthy?(params[:consent])

    if duplicate_inquiry?(inquiry)
      return render json: { error: "A similar inquiry was recently submitted with this email." }, status: :conflict
    end

    inquiry.save!
    render json: { message: "Inquiry submitted successfully", inquiry: { reference_number: inquiry.reference_number } }, status: :created
  rescue ActiveRecord::RecordInvalid => e
    render json: { errors: e.record.errors.to_hash }, status: :unprocessable_entity
  rescue StandardError => e
    Rails.logger.error("[Inquiries#create] #{e.class}: #{e.message}")
    render json: { error: "We could not submit your inquiry. Please try again." }, status: :internal_server_error
  end

  private

  def inquiry_params
    params.permit(:full_name, :email, :phone, :company_name, :company_website, :inquiry_type,
                  :project_description, :budget_range, :timeline, :source, :utm_source,
                  :utm_medium, :utm_campaign, :utm_term, :utm_content, :project_brief_url,
                  :consent, :website)
  end

  def duplicate_inquiry?(inquiry)
    Inquiry.where(email: inquiry.email, inquiry_type: inquiry.inquiry_type)
           .where(created_at: 24.hours.ago..).exists?
  end

  def reject_spam
    return if params[:website].blank?

    render json: { error: "Invalid submission" }, status: :unprocessable_entity
  end

  def enforce_rate_limit
    key = "inquiries:#{Digest::SHA256.hexdigest(request.remote_ip.to_s)}"
    count = Rails.cache.increment(key, 1, expires_in: 1.hour)
    return unless count && count > 5

    render json: { error: "Too many submissions. Please try again later." }, status: :too_many_requests
  end

  def truthy?(value)
    ActiveModel::Type::Boolean.new.cast(value)
  end
end
