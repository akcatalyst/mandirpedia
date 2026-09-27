class CareerApplicationStatusHistory < ApplicationRecord
  belongs_to :career_application
  belongs_to :changed_by, class_name: "User", optional: true

  enum :old_status, CareerApplication.statuses, prefix: :old
  enum :new_status, CareerApplication.statuses, prefix: :new

  validates :new_status, presence: true
end
