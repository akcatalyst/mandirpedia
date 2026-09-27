# frozen_string_literal: true

ActiveAdmin.register_page "Career Dashboard" do
  menu parent: "Careers", priority: 0, label: "Dashboard"

  action_item :new_job do
    link_to "Create job", new_admin_career_job_path
  end

  action_item :applications do
    link_to "View applications", admin_career_applications_path
  end

  content title: "Careers dashboard" do
    columns do
      [
        ["Active jobs", CareerJob.publicly_available.count, admin_career_jobs_path(scope: "published")],
        ["Draft jobs", CareerJob.draft.count, admin_career_jobs_path(scope: "draft")],
        ["New applications", CareerApplication.applied.count, admin_career_applications_path(scope: "applied")],
        ["Shortlisted", CareerApplication.shortlisted.count, admin_career_applications_path(scope: "shortlisted")]
      ].each do |label, value, path|
        column do
          panel label do
            h2 link_to(value, path)
          end
        end
      end
    end

    columns do
      [
        ["Interviews scheduled", CareerApplication.interview_scheduled.count, admin_career_applications_path(scope: "interview_scheduled")],
        ["Offered candidates", CareerApplication.offered.count, admin_career_applications_path(scope: "offered")],
        ["Hired", CareerApplication.hired.count, admin_career_applications_path(scope: "hired")],
        ["Applications (30 days)", CareerApplication.where(created_at: 30.days.ago..).count, admin_career_applications_path]
      ].each do |label, value, path|
        column do
          panel label do
            h2 link_to(value, path)
          end
        end
      end
    end

    columns do
      column span: 2 do
        panel "Recent applications" do
          applications = CareerApplication.includes(:career_job).recent_first.limit(10)

          if applications.any?
            table_for applications do
              column("Reference") do |application|
                link_to application.application_reference, admin_career_application_path(application)
              end
              column :full_name
              column("Position", &:position_name)
              column(:status) { |application| status_tag application.status }
              column("Applied") { |application| l(application.created_at, format: :short) }
            end
          else
            para "No applications received yet."
          end
        end
      end

      column do
        panel "Candidate pipeline" do
          table_for CareerApplication.statuses.keys do
            column("Stage") { |status| status.humanize }
            column("Candidates") do |status|
              link_to CareerApplication.public_send(status).count,
                      admin_career_applications_path(scope: status)
            end
          end
        end
      end
    end

    columns do
      column do
        panel "Upcoming interviews" do
          interviews = CareerInterview.scheduled
                                      .where(scheduled_at: Time.current..)
                                      .includes(career_application: :career_job)
                                      .order(:scheduled_at)
                                      .limit(8)

          if interviews.any?
            table_for interviews do
              column("Candidate") do |interview|
                link_to interview.career_application.full_name,
                        admin_career_application_path(interview.career_application)
              end
              column("Round", &:interview_round)
              column("When") { |interview| l(interview.scheduled_at, format: :short) }
              column("Manage") { |interview| link_to "Open", admin_career_interview_path(interview) }
            end
          else
            para "No upcoming interviews."
          end
        end
      end

      column do
        panel "Applications by job" do
          jobs = CareerJob.left_joins(:career_applications)
                          .select("career_jobs.*, COUNT(career_applications.id) AS applications_count")
                          .group("career_jobs.id")
                          .order(Arel.sql("COUNT(career_applications.id) DESC"))
                          .limit(8)

          if jobs.any?
            table_for jobs do
              column("Job") { |job| link_to job.title, admin_career_job_path(job) }
              column("Status") { |job| status_tag job.status }
              column("Applications") { |job| job.read_attribute(:applications_count) }
            end
          else
            para "No jobs created yet."
          end
        end
      end
    end
  end
end
