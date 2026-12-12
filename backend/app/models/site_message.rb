# A message from a website contact form (e.g. "add my shop" on paraspur.com)
# or from the feedback screen of one of our apps.
# Saved here (admin → Site Messages) and emailed to SiteMessageMailer::INBOX.
class SiteMessage < ApplicationRecord
  CATEGORIES = ["Business Listing", "Directory Update", "News Tip", "Village Data", "General Inquiry",
                "App Feedback", "Bug Report"].freeze
  # The website, or the app a message came from (in-app "Contact us" / feedback).
  SITES = %w[paraspur.com hanuman-chalisa mandirpedia trending-ai-prompts mehndi-design indian-space-hub].freeze

  enum :status, { unread: 0, replied: 1, done: 2, spam: 3 }

  normalizes :email, with: ->(email) { email.to_s.strip.downcase }
  normalizes :full_name, :phone, with: ->(value) { value.to_s.squish }

  validates :site, inclusion: { in: SITES }
  validates :full_name, presence: true, length: { in: 2..100 }
  validates :email, presence: true, length: { maximum: 200 }, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :phone, length: { maximum: 20 }, format: { with: /\A[+\d\s()-]*\z/ }, allow_blank: true
  validates :category, inclusion: { in: CATEGORIES }
  validates :message, presence: true, length: { in: 10..5000 }

  def self.ransackable_attributes(auth_object = nil)
    %w[id site full_name email phone category status created_at]
  end

  def self.ransackable_associations(auth_object = nil)
    []
  end
end
