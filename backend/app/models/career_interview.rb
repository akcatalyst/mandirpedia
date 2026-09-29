class CareerInterview < ApplicationRecord
  enum :interview_type, { hr: 0, technical: 1, managerial: 2, final: 3 }
  enum :status, { scheduled: 0, completed: 1, cancelled: 2 }

  belongs_to :career_application
  belongs_to :interviewer, class_name: "User", optional: true

  validates :interview_round, :scheduled_at, :time_zone, presence: true
  validate :meeting_details_present


  def self.ransackable_attributes(_auth_object = nil)
    %w[career_application_id created_at id interview_round interview_type interviewer_id
       scheduled_at status time_zone updated_at]
  end

  def self.ransackable_associations(_auth_object = nil)
    %w[career_application interviewer]
  end

  private

  def meeting_details_present
    return if meeting_link.present? || location.present?

    errors.add(:base, "Provide a meeting link or interview location")
  end

end
