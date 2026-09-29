class CareerSetting < ApplicationRecord
  validates :future_opportunities_heading, :future_opportunities_message, presence: true
  validate :only_one_record, on: :create

  def self.current
    first || new
  end

  def self.general_applications_enabled?
    current.general_applications_enabled?
  end

  def self.ransackable_attributes(_auth_object = nil)
    %w[
      created_at future_opportunities_heading future_opportunities_message
      general_applications_enabled id updated_at
    ]
  end

  private

  def only_one_record
    errors.add(:base, "Only one careers setting record is allowed") if self.class.exists?
  end
end
