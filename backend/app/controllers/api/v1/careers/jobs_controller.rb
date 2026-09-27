class Api::V1::Careers::JobsController < Api::V1::BaseController
  def index
    jobs = apply_filters(CareerJob.publicly_available.recent_first)
    settings = CareerSetting.current
    render json: {
      jobs: jobs.map { |job| serialize_job(job) },
      settings: {
        general_applications_enabled: settings.general_applications_enabled?,
        future_opportunities_heading: settings.future_opportunities_heading,
        future_opportunities_message: settings.future_opportunities_message
      }
    }
  end

  def show
    job = CareerJob.publicly_available.find_by!(slug: params[:slug])
    render json: { job: serialize_job(job, detailed: true) }
  rescue ActiveRecord::RecordNotFound
    render json: { error: "Job not found" }, status: :not_found
  end

  private

  def apply_filters(scope)
    if params[:query].present?
      query = "%#{ActiveRecord::Base.sanitize_sql_like(params[:query].strip)}%"
      scope = scope.where(
        "title ILIKE :query OR short_description ILIKE :query OR required_skills ILIKE :query",
        query: query
      )
    end
    scope = scope.where(department: params[:department]) if params[:department].present?
    scope = scope.where(location: params[:location]) if params[:location].present?
    if CareerJob.employment_types.key?(params[:employment_type])
      scope = scope.where(employment_type: params[:employment_type])
    end
    scope = scope.where(work_mode: params[:work_mode]) if CareerJob.work_modes.key?(params[:work_mode])
    scope
  end

  def serialize_job(job, detailed: false)
    data = {
      id: job.id,
      title: job.title,
      slug: job.slug,
      department: job.department,
      location: job.location,
      employment_type: job.employment_type,
      work_mode: job.work_mode,
      experience_min: job.experience_min,
      experience_max: job.experience_max,
      salary_min: job.show_salary? ? job.salary_min : nil,
      salary_max: job.show_salary? ? job.salary_max : nil,
      salary_currency: job.show_salary? ? job.salary_currency : nil,
      show_salary: job.show_salary?,
      vacancies: job.vacancies,
      short_description: job.short_description,
      required_skills: job.skills_list,
      application_deadline: job.application_deadline,
      published_at: job.published_at,
      accepting_applications: job.accepting_applications?
    }

    if detailed
      data.merge!(
        description: job.description,
        responsibilities: job.responsibilities,
        required_qualifications: job.required_qualifications,
        preferred_qualifications: job.preferred_qualifications,
        benefits: job.benefits
      )
    end
    data
  end
end
