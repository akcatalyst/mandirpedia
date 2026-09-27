ActiveAdmin.register CareerInterview do
  menu parent: "Careers", priority: 3
  actions :all, except: :destroy

  permit_params :career_application_id, :interview_round, :interview_type,
                :scheduled_at, :time_zone, :interviewer_id, :meeting_link,
                :location, :status, :internal_notes, :feedback

  filter :career_application
  filter :interview_type, as: :select, collection: CareerInterview.interview_types
  filter :status, as: :select, collection: CareerInterview.statuses
  filter :scheduled_at
  filter :interviewer

  index do
    id_column
    column("Candidate") { |interview| link_to interview.career_application.full_name, admin_career_application_path(interview.career_application) }
    column("Job") { |interview| interview.career_application.position_name }
    column :interview_round
    column :interview_type
    column :scheduled_at
    column :time_zone
    column :interviewer
    column(:status) { |interview| status_tag interview.status }
    actions
  end

  form do |f|
    f.semantic_errors
    f.inputs do
      f.input :career_application,
              collection: CareerApplication.recent_first.map { |application| [ "#{application.application_reference} - #{application.full_name}", application.id ] },
              selected: f.object.career_application_id || params[:career_application_id]
      f.input :interview_round
      f.input :interview_type, as: :select, collection: CareerInterview.interview_types.keys.map { |v| [ v.humanize, v ] }
      f.input :scheduled_at, as: :datetime_picker
      f.input :time_zone
      f.input :interviewer, collection: User.where(role: [ :super_admin, :admin ])
      f.input :meeting_link
      f.input :location
      f.input :status, as: :select, collection: CareerInterview.statuses.keys.map { |v| [ v.humanize, v ] }
      f.input :internal_notes
      f.input :feedback
    end
    f.actions
  end

  show do
    attributes_table do
      row("Candidate") { |interview| link_to interview.career_application.full_name, admin_career_application_path(interview.career_application) }
      row("Job") { |interview| interview.career_application.position_name }
      row :interview_round
      row :interview_type
      row :scheduled_at
      row :time_zone
      row :interviewer
      row :meeting_link
      row :location
      row(:status) { |interview| status_tag interview.status }
      row :internal_notes
      row :feedback
      row :created_at
      row :updated_at
    end
  end

  controller do
    def create
      super do |success, _failure|
        success.html do
          resource.career_application.status_changed_by = current_user
          resource.career_application.update!(status: :interview_scheduled)
          redirect_to admin_career_application_path(resource.career_application)
        end
      end
    end
  end
end
