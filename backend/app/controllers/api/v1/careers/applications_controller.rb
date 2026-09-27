require "digest"

class Api::V1::Careers::ApplicationsController < Api::V1::BaseController
  before_action :reject_spam
  before_action :enforce_rate_limit

  def create
    job = find_job
    if job.nil? && !CareerSetting.general_applications_enabled?
      return render json: { error: "General applications are currently closed" },
                    status: :unprocessable_entity
    end
    if job && !job.accepting_applications?
      return render json: { error: "This position is not accepting applications" },
                    status: :unprocessable_entity
    end

    application = CareerApplication.new(application_params.except(:career_job_slug, :consent))
    application.career_job = job
    application.consent_accepted_at = Time.current if truthy?(params[:consent])

    if duplicate_application?(application)
      return render json: {
        error: "An application for this opportunity was recently submitted with this email."
      }, status: :conflict
    end

    application.save!


    render json: {
      message: "Application submitted successfully",
      application: {
        full_name: application.full_name,
        position: application.position_name,
        reference: application.application_reference
      }
    }, status: :created
  rescue ActiveRecord::RecordNotFound
    render json: { error: "Job not found" }, status: :not_found
  rescue ActiveRecord::RecordInvalid => e
    render json: { errors: e.record.errors.to_hash }, status: :unprocessable_entity
  rescue ActiveRecord::RecordNotUnique
    render json: { error: "This application has already been submitted." }, status: :conflict
  rescue StandardError => e
    Rails.logger.error("[Careers::Applications#create] #{e.class}: #{e.message}")
    render json: { error: "We could not submit your application. Please try again." },
           status: :internal_server_error
  end

  private

  def application_params
    params.permit(
      :career_job_slug, :submission_token, :full_name, :email, :phone,
      :current_location, :linkedin_url, :github_url, :portfolio_url,
      :total_experience, :relevant_experience, :current_company, :current_ctc,
      :expected_ctc, :notice_period, :qualification, :skills, :cover_letter,
      :motivation, :available_from, :resume_url, :consent
    )
  end

  def find_job
    slug = application_params[:career_job_slug]
    return nil if slug.blank?

    CareerJob.find_by!(slug: slug)
  end

  def duplicate_application?(application)
    CareerApplication.where(
      career_job_id: application.career_job_id,
      email: application.email.to_s.strip.downcase
    ).where(created_at: 24.hours.ago..).exists?
  end

  def reject_spam
    return if params[:website].blank?

    render json: { error: "Invalid submission" }, status: :unprocessable_entity
  end

  def enforce_rate_limit
    key = "career-applications:#{Digest::SHA256.hexdigest(request.remote_ip.to_s)}"
    count = Rails.cache.increment(key, 1, expires_in: 1.hour)
    return unless count && count > 5

    render json: { error: "Too many submissions. Please try again later." },
           status: :too_many_requests
  end

  def truthy?(value)
    ActiveModel::Type::Boolean.new.cast(value)
  end
end
