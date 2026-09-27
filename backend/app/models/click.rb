class Click < ApplicationRecord
  belongs_to :share_page
  belongs_to :app
  belongs_to :share_page_app, optional: true
  belongs_to :visit, optional: true

  validates :visitor_id, presence: true

  # Clicks tied to a bot-flagged visit are excluded from human-facing analytics.
  # A click with no matched visit (e.g. a returning visitor without a fresh
  # page load) is treated as human, since we have no signal to say otherwise.
  scope :human, -> { left_joins(:visit).where(visits: { is_bot: [false, nil] }) }

  def self.ransackable_attributes(auth_object = nil)
    %w[id visitor_id destination_url utm_source utm_medium utm_campaign referral_code created_at]
  end
end
