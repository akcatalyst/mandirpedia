class InquiryNote < ApplicationRecord
  belongs_to :inquiry
  belongs_to :admin_user, class_name: "User"

  validates :content, presence: true, length: { maximum: 10_000 }
end
