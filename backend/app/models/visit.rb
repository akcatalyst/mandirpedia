class Visit < ApplicationRecord
  belongs_to :share_page
  has_many :clicks, dependent: :nullify

  validates :visitor_id, presence: true

  scope :human, -> { where(is_bot: false) }

  def self.ransackable_attributes(auth_object = nil)
    %w[id visitor_id referrer device_type browser os country utm_source utm_medium
       utm_campaign referral_code is_bot created_at]
  end
end
