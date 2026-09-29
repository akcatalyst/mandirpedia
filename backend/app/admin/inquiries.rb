ActiveAdmin.register Inquiry do
  menu priority: 3, label: "Inquiries"
  actions :index, :show, :edit, :update

  permit_params :status, :assigned_to_id, :next_follow_up_at

  scope :all, default: true
  Inquiry.statuses.each_key { |status| scope status.to_sym }

  filter :reference_number
  filter :full_name
  filter :email
  filter :phone
  filter :company_name
  filter :inquiry_type, as: :select, collection: Inquiry::INQUIRY_TYPES
  filter :budget_range
  filter :source
  filter :status, as: :select, collection: Inquiry.statuses
  filter :assigned_to, as: :select, collection: -> { User.admin.or(User.super_admin).order(:email) }
  filter :created_at

  index title: "Inquiries" do
    selectable_column
    column("Reference") { |inquiry| link_to inquiry.reference_number, admin_inquiry_path(inquiry) }
    column :full_name
    column :company_name
    column :inquiry_type
    column :budget_range
    column("Received", &:created_at)
    column("Assigned to") { |inquiry| inquiry.assigned_to&.email || "Unassigned" }
    column("Status") { |inquiry| status_tag status_label(inquiry.status) }
    actions
  end

  show title: proc { |inquiry| "Inquiry #{inquiry.reference_number}" } do
    columns do
      column span: 2 do
        panel "Client information" do
          attributes_table_for resource do
            row :reference_number
            row :full_name
            row(:email) { |inquiry| mail_to inquiry.email }
            row(:phone) { |inquiry| inquiry.phone.present? ? link_to(inquiry.phone, "tel:#{inquiry.phone}") : "—" }
            row :company_name
            row(:company_website) do |inquiry|
              link_to inquiry.company_website, inquiry.company_website, target: "_blank", rel: "noopener" if inquiry.company_website.present?
            end
            row("Received", &:created_at)
            row :consent_accepted_at
          end
        end

        panel "Requirement" do
          attributes_table_for resource do
            row :inquiry_type
            row :budget_range
            row :timeline
            row :source
            row(:project_description) { |inquiry| simple_format(inquiry.project_description) }
          end
        end

        if resource.project_brief_url.present?
          panel "Project brief" do
            para link_to("Open Google Drive brief", resource.project_brief_url, target: "_blank", rel: "noopener", class: "button")
          end
        end

        panel "Internal notes" do
          table_for resource.inquiry_notes.includes(:admin_user).order(created_at: :desc) do
            column :content
            column("Admin") { |note| note.admin_user.email }
            column :created_at
          end
          active_admin_form_for InquiryNote.new, url: add_note_admin_inquiry_path(resource) do |f|
            f.inputs { f.input :content, as: :text }
            f.actions { f.action :submit, label: "Add internal note" }
          end
        end

        panel "Attribution" do
          attributes_table_for resource do
            row :utm_source
            row :utm_medium
            row :utm_campaign
            row :utm_term
            row :utm_content
          end
        end
      end

      column do
        panel "Manage inquiry" do
          para "Status: #{status_label(resource.status)}"
          form action: update_status_admin_inquiry_path(resource), method: :post do
            select name: "status" do
              Inquiry.statuses.keys.each do |status|
                option status_label(status), value: status, selected: resource.status == status
              end
            end
            input type: "submit", value: "Update status"
          end
          hr
          form action: assign_admin_inquiry_path(resource), method: :post do
            select name: "assigned_to_id" do
              option "Unassigned", value: ""
              User.admin.or(User.super_admin).order(:email).each do |user|
                option user.email, value: user.id, selected: resource.assigned_to_id == user.id
              end
            end
            input type: "submit", value: "Assign inquiry"
          end
        end
      end
    end
  end

  member_action :update_status, method: :post do
    unless Inquiry.statuses.key?(params[:status])
      return redirect_to resource_path, alert: "Invalid inquiry status."
    end

    resource.update!(status: params[:status])
    redirect_to resource_path, notice: "Inquiry status updated."
  end

  member_action :assign, method: :post do
    assignee = params[:assigned_to_id].presence && User.find_by(id: params[:assigned_to_id])
    resource.update!(assigned_to: assignee)
    redirect_to resource_path, notice: assignee ? "Inquiry assigned to #{assignee.email}." : "Inquiry unassigned."
  end

  member_action :add_note, method: :post do
    note = resource.inquiry_notes.new(content: params.dig(:inquiry_note, :content), admin_user: current_user)
    if note.save
      redirect_to resource_path, notice: "Internal note added."
    else
      redirect_to resource_path, alert: note.errors.full_messages.to_sentence
    end
  end

  controller do
    helper_method :status_label

    def status_label(status)
      status == "new_inquiry" ? "New" : status.humanize
    end
  end
end
