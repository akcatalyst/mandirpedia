ActiveAdmin.register CareerJob do
  menu parent: "Careers", priority: 1
  config.remove_action_item :destroy

  permit_params :title, :slug, :department, :location, :employment_type, :work_mode,
                :experience_min, :experience_max, :salary_min, :salary_max,
                :salary_currency, :show_salary, :vacancies, :short_description,
                :description, :responsibilities, :required_qualifications,
                :preferred_qualifications, :required_skills, :benefits, :status,
                :application_deadline, :published_at

  scope :all, default: true
  scope :draft
  scope :published
  scope :closed
  scope :archived

  filter :title
  filter :department
  filter :location
  filter :employment_type, as: :select, collection: CareerJob.employment_types
  filter :work_mode, as: :select, collection: CareerJob.work_modes
  filter :status, as: :select, collection: CareerJob.statuses
  filter :application_deadline
  filter :created_at

  index do
    selectable_column
    id_column
    column :title
    column :department
    column :location
    column("Type") { |job| job.employment_type.humanize }
    column("Experience") do |job|
      [ job.experience_min, job.experience_max ].compact.join(" - ") + " years"
    end
    column("Applications") { |job| job.career_applications.count }
    column(:status) { |job| status_tag job.status }
    column :published_at
    column :application_deadline
    actions
  end

  form do |f|
    f.semantic_errors
    f.inputs "Basic details" do
      f.input :title
      f.input :slug, hint: "Leave blank to generate it from the title."
      f.input :department
      f.input :location
      f.input :employment_type, as: :select, collection: CareerJob.employment_types.keys.map { |v| [ v.humanize, v ] }
      f.input :work_mode, as: :select, collection: CareerJob.work_modes.keys.map { |v| [ v.humanize, v ] }
      f.input :experience_min
      f.input :experience_max
      f.input :vacancies
    end
    f.inputs "Compensation" do
      f.input :salary_min
      f.input :salary_max
      f.input :salary_currency
      f.input :show_salary
    end
    f.inputs "Job content" do
      f.input :short_description
      f.input :description
      f.input :responsibilities, hint: "Use one item per line."
      f.input :required_qualifications, hint: "Use one item per line."
      f.input :preferred_qualifications, hint: "Use one item per line."
      f.input :required_skills, hint: "Separate skills with commas or new lines."
      f.input :benefits, hint: "Use one item per line."
    end
    f.inputs "Publishing" do
      f.input :status, as: :select, collection: CareerJob.statuses.keys.map { |v| [ v.humanize, v ] }
      f.input :application_deadline, as: :datepicker
      f.input :published_at, as: :datetime_picker
    end
    f.actions
  end

  show do
    attributes_table do
      row :title
      row :slug
      row :department
      row :location
      row :employment_type
      row :work_mode
      row :experience_min
      row :experience_max
      row :vacancies
      row :salary_min
      row :salary_max
      row :salary_currency
      row :show_salary
      row :status do |job|
        status_tag job.status
      end
      row :application_deadline
      row :published_at
      row :short_description
      row(:description) { |job| simple_format(job.description) }
      row(:responsibilities) { |job| simple_format(job.responsibilities) }
      row(:required_qualifications) { |job| simple_format(job.required_qualifications) }
      row(:preferred_qualifications) { |job| simple_format(job.preferred_qualifications) }
      row(:required_skills) { |job| simple_format(job.required_skills) }
      row(:benefits) { |job| simple_format(job.benefits) }
      row :created_at
      row :updated_at
    end

    panel "Applications" do
      table_for resource.career_applications.recent_first.limit(20) do
        column("Reference") { |application| link_to application.application_reference, admin_career_application_path(application) }
        column :full_name
        column :email
        column(:status) { |application| status_tag application.status }
        column :created_at
      end
    end
  end

  action_item :publish, only: :show, if: proc { !resource.published? } do
    button_to "Publish", publish_admin_career_job_path(resource),
              method: :put, class: "button"
  end

  action_item :close, only: :show, if: proc { resource.published? } do
    button_to "Close", close_admin_career_job_path(resource),
              method: :put,
              form: { data: { turbo_confirm: "Close this job? It will stop accepting applications." } },
              class: "button"
  end

  action_item :duplicate, only: :show do
    button_to "Duplicate", duplicate_admin_career_job_path(resource),
              method: :post, class: "button"
  end

  action_item :delete_job, only: :show do
    button_to "Delete job", remove_admin_career_job_path(resource),
              method: :delete,
              form: { data: { turbo_confirm: "Delete this job? This cannot be undone." } },
              class: "button"
  end

  member_action :publish, method: :put do
    resource.update!(status: :published, published_at: Time.current)
    redirect_to resource_path, notice: "Job published."
  end

  member_action :unpublish, method: :put do
    resource.update!(status: :draft)
    redirect_to resource_path, notice: "Job moved to draft."
  end

  member_action :close, method: :put do
    resource.update!(status: :closed)
    redirect_to resource_path, notice: "Job closed."
  end

  member_action :archive, method: :put do
    resource.update!(status: :archived)
    redirect_to resource_path, notice: "Job archived."
  end

  member_action :remove, method: :delete do
    if resource.destroy
      redirect_to collection_path, notice: "Job deleted."
    else
      redirect_to resource_path,
                  alert: "Job could not be deleted: #{resource.errors.full_messages.to_sentence}"
    end
  end

  member_action :duplicate, method: :post do
    copy = resource.dup
    copy.title = "#{resource.title} (Copy)"
    copy.slug = "#{resource.slug}-copy-#{Time.current.to_i}"
    copy.status = :draft
    copy.published_at = nil
    copy.save!
    redirect_to edit_admin_career_job_path(copy), notice: "Draft copy created."
  end
end
