class SharePage < ApplicationRecord
  PLATFORMS = %w[linkedin instagram whatsapp youtube website blog qr other].freeze

  belongs_to :campaign, optional: true
  has_many :share_page_apps, -> { order(position: :asc) }, dependent: :destroy, inverse_of: :share_page
  has_many :apps, through: :share_page_apps
  has_many :visits, dependent: :destroy
  has_many :clicks, dependent: :destroy

  accepts_nested_attributes_for :share_page_apps, allow_destroy: true

  before_validation :generate_token, on: :create

  validates :name, presence: true
  validates :token, presence: true, uniqueness: true, format: { with: /\A[a-zA-Z0-9]+\z/ }
  validates :platform, inclusion: { in: PLATFORMS }, allow_blank: true

  scope :active, -> { where(active: true) }

  def self.ransackable_attributes(auth_object = nil)
    %w[id name token title platform referral_code active created_at campaign_id]
  end

  def self.ransackable_associations(auth_object = nil)
    %w[campaign share_page_apps apps visits clicks]
  end

  def public_url(host = nil)
    raw_base = host.presence || ENV["PUBLIC_APP_HOST"].presence || "https://mandirpedia.com"
    base = raw_base.to_s.sub(":3001", ":3000")
    "#{base.chomp('/')}/p/#{token}"
  end

  def visible_apps
    share_page_apps.includes(:app).where(visible: true).where(apps: { active: true })
                   .references(:apps).order(position: :asc)
  end

  # ---- Analytics (efficient SQL aggregation, no loading events into memory) ----

  def page_views
    visits.where(is_bot: false).count
  end

  def unique_visitors
    visits.where(is_bot: false).distinct.count(:visitor_id)
  end

  def app_click_count
    clicks.human.count
  end

  def click_through_rate
    return 0.0 if unique_visitors.zero?

    (clicks.human.distinct.count(:visitor_id).to_f / unique_visitors * 100).round(1)
  end

  def visitors_with_no_click
    [unique_visitors - clicks.human.distinct.count(:visitor_id), 0].max
  end

  # Per-app performance: clicks, unique visitors, CTR against page views
  def app_performance
    click_counts = clicks.human.group(:app_id).count
    unique_click_visitors = clicks.human.group(:app_id).distinct.count(:visitor_id)
    views = [page_views, 1].max

    apps.map do |app|
      c = click_counts[app.id] || 0
      uv = unique_click_visitors[app.id] || 0
      {
        app: app,
        clicks: c,
        unique_visitors: uv,
        ctr: ((c.to_f / views) * 100).round(1)
      }
    end.sort_by { |row| -row[:clicks] }
  end

  def top_app
    app_performance.first&.dig(:app)
  end

  def traffic_sources
    visits.where(is_bot: false).group(:utm_source).count
          .transform_keys { |k| k.presence || "direct" }
  end

  def device_breakdown
    visits.where(is_bot: false).group(:device_type).count
  end

  private

  def generate_token
    return if token.present?

    loop do
      candidate = SecureRandom.alphanumeric(8)
      unless SharePage.exists?(token: candidate)
        self.token = candidate
        break
      end
    end
  end
end
