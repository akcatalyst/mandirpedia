ActiveAdmin.register CareerApplication do
  menu parent: "Careers", priority: 2
  actions :index, :show

  scope :all, default: true
  CareerApplication.statuses.each_key { |status| scope status.to_sym }

  filter :application_reference
  filter :full_name
  filter :email
  filter :career_job
  filter :status, as: :select, collection: CareerApplication.statuses
  filter :current_location
  filter :total_experience
  filter :created_at

  index do
    selectable_column
    id_column
    column :application_reference
    column :full_name
    column :email
    column :phone
    column("Applied job") { |application| application.position_name }
    column :total_experience
    column("Application date", &:created_at)
    column(:status) { |application| status_tag application.status }
    column("Resume") do |application|
      link_to("Open link", application.resume_url, target: "_blank", rel: "noopener") if application.resume_url.present?
    end
    actions
  end

  show title: proc { |application| "#{application.full_name} - #{application.application_reference}" } do
    columns do
      column span: 2 do
        panel "Candidate information" do
          attributes_table_for resource do
            row :application_reference
            row("Application type") { |application| application.general_application? ? "General application" : "Job application" }
            row("Applied job") { |application| application.position_name }
            row :status do |application|
              status_tag application.status
            end
            row :full_name
            row :email
            row :phone
            row :current_location
            row :total_experience
            row :relevant_experience
            row :current_company
            row :current_ctc
            row :expected_ctc
            row :notice_period
            row :qualification
            row(:skills) { |application| simple_format(application.skills) }
            row :linkedin_url do |application|
              link_to application.linkedin_url, application.linkedin_url, target: "_blank", rel: "noopener" if application.linkedin_url.present?
            end
            row :github_url do |application|
              link_to application.github_url, application.github_url, target: "_blank", rel: "noopener" if application.github_url.present?
            end
            row :portfolio_url do |application|
              link_to application.portfolio_url, application.portfolio_url, target: "_blank", rel: "noopener" if application.portfolio_url.present?
            end
            row(:cover_letter) { |application| simple_format(application.cover_letter) }
            row(:motivation) { |application| simple_format(application.motivation) }
            row :available_from
            row :consent_accepted_at
            row :created_at
          end
        end

        panel "Resume link" do
          if resource.resume_url.present?
            span link_to("Open candidate resume", resource.resume_url, target: "_blank", rel: "noopener")
          else
            status_tag "Missing", class: "error"
          end
        end

        panel "Internal notes" do
          table_for resource.career_application_notes.order(created_at: :desc) do
            column :content
            column("Admin") { |note| note.admin_user.email }
            column :created_at
          end
          active_admin_form_for CareerApplicationNote.new,
                                url: add_note_admin_career_application_path(resource) do |f|
            f.inputs { f.input :content, as: :text }
            f.actions { f.action :submit, label: "Add internal note" }
          end
        end

        panel "Interviews" do
          table_for resource.career_interviews.order(scheduled_at: :desc) do
            column :interview_round
            column :interview_type
            column :scheduled_at
            column :time_zone
            column :status
            column("Interviewer") { |interview| interview.interviewer&.email }
            column("Actions") { |interview| link_to "Manage", admin_career_interview_path(interview) }
          end
          para link_to("Schedule interview", new_admin_career_interview_path(career_application_id: resource.id), class: "button")
        end

        panel "Activity timeline" do
          table_for resource.career_application_status_histories.order(created_at: :desc) do
            column("From") { |history| history.old_status&.humanize || "Application received" }
            column("To") { |history| history.new_status.humanize }
            column("Changed by") { |history| history.changed_by&.email || "System" }
            column :created_at
          end
        end
      end

      column do
        panel "Change status" do
          form action: update_status_admin_career_application_path(resource), method: :post do
            select name: "status" do
              CareerApplication.statuses.keys.each do |status|
                option status.humanize, value: status, selected: resource.status == status
              end
            end
            input type: "submit", value: "Update status"
          end
        end
      end
    end
  end

  member_action :update_status, method: :post do
    unless CareerApplication.statuses.key?(params[:status])
      return redirect_to resource_path, alert: "Invalid application status."
    end

    resource.status_changed_by = current_user
    resource.update!(status: params[:status])
    redirect_to resource_path, notice: "Application status updated."
  end

  member_action :add_note, method: :post do
    note = resource.career_application_notes.new(
      content: params.dig(:career_application_note, :content),
      admin_user: current_user
    )
    if note.save
      redirect_to resource_path, notice: "Internal note added."
    else
      redirect_to resource_path, alert: note.errors.full_messages.to_sentence
    end
  end

end
