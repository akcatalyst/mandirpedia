class CareerApplication < ApplicationRecord

  enum :status, {
    applied: 0,
    under_review: 1,
    shortlisted: 2,
    interview_scheduled: 3,
    interview_completed: 4,
    offered: 5,
    hired: 6,
    rejected: 7,
    withdrawn: 8
  }

  belongs_to :career_job, optional: true
  has_many :career_application_notes, dependent: :destroy
  has_many :career_application_status_histories, dependent: :destroy
  has_many :career_interviews, dependent: :destroy

  attr_accessor :status_changed_by

  normalizes :email, with: ->(email) { email.strip.downcase }
  normalizes :resume_url, with: ->(url) { url.to_s.strip }
  validates :application_reference, :submission_token, presence: true, uniqueness: true
  validates :full_name, :email, :phone, :current_location, :qualification, :resume_url,
            :skills, :consent_accepted_at, presence: true
  validates :email, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :linkedin_url, :github_url, :portfolio_url, :resume_url,
            format: { with: /\Ahttps?:\/\//i, allow_blank: true }
  validates :total_experience, :relevant_experience,
            numericality: { greater_than_or_equal_to: 0 }
  validate :relevant_experience_is_valid
  validate :resume_url_is_google_drive_link

  before_validation :assign_application_reference, on: :create
  after_create :record_initial_status
  after_update :record_status_change, if: :saved_change_to_status?

  scope :recent_first, -> { order(created_at: :desc) }

  def general_application?
    career_job_id.nil?
  end

  def position_name
    career_job&.title || "General application"
  end

  def self.ransackable_attributes(_auth_object = nil)
    %w[application_reference career_job_id created_at current_location email full_name id
       relevant_experience status total_experience updated_at]
  end

  def self.ransackable_associations(_auth_object = nil)
    %w[career_job]
  end

  private

  def assign_application_reference
    return if application_reference.present?

    loop do
      self.application_reference = "AKC-#{Time.current.strftime('%Y%m%d')}-#{SecureRandom.hex(3).upcase}"
      break unless self.class.exists?(application_reference: application_reference)
    end
  end

  def relevant_experience_is_valid
    return if relevant_experience.blank? || total_experience.blank? || relevant_experience <= total_experience

    errors.add(:relevant_experience, "cannot exceed total experience")
  end

  def resume_url_is_google_drive_link
    return if resume_url.blank?

    host = URI.parse(resume_url).host
    return if %w[drive.google.com docs.google.com drive.usercontent.google.com].include?(host)

    errors.add(:resume_url, "must be a Google Drive link")
  rescue URI::InvalidURIError
    errors.add(:resume_url, "must be a valid Google Drive link")
  end

  def record_initial_status
    career_application_status_histories.create!(new_status: self.class.statuses.fetch(status))
  end

  def record_status_change
    old_value, new_value = saved_change_to_status
    career_application_status_histories.create!(
      old_status: old_value,
      new_status: new_value,
      changed_by: status_changed_by
    )
  end
end
