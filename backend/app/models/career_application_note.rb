class CareerApplicationNote < ApplicationRecord
  belongs_to :career_application
  belongs_to :admin_user, class_name: "User"

  validates :content, presence: true, length: { maximum: 10_000 }
end
