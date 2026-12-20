class App < ApplicationRecord
  has_many :share_page_apps, dependent: :destroy
  has_many :share_pages, through: :share_page_apps
  # clicks.app_id can't be empty (and the database already deletes them with
  # the app), so they go with it; nullify made every app delete fail.
  has_many :clicks, dependent: :delete_all
  # A banner for an app that no longer exists can't send anyone anywhere.
  # destroy (not delete_all) so their uploaded files are removed too.
  has_many :promo_banners, dependent: :destroy

  before_validation :generate_slug, on: :create

  validates :name, presence: true
  validates :slug, presence: true, uniqueness: true, format: { with: /\A[a-z0-9-]+\z/ }
  # Only real WhatsApp Channel links, so the Join button can't send people
  # somewhere else. e.g. https://whatsapp.com/channel/0029Va...
  validates :whatsapp_channel_url,
            format: { with: %r{\Ahttps://(www\.)?whatsapp\.com/channel/[A-Za-z0-9_-]+/?\z},
                      message: "must be a WhatsApp Channel link, like https://whatsapp.com/channel/0029Va..." },
            allow_blank: true

  before_validation { self.whatsapp_channel_url = whatsapp_channel_url.to_s.strip.presence }

  scope :active, -> { where(active: true) }
  scope :featured, -> { where(featured: true) }
  scope :ordered, -> { order(display_order: :asc, name: :asc) }

  def self.ransackable_attributes(auth_object = nil)
    %w[id name slug category active featured display_order created_at]
  end

  def self.ransackable_associations(auth_object = nil)
    %w[share_page_apps share_pages clicks]
  end

  # Destination picked when a visitor clicks, based on device type.
  # Virtual attribute for admin forms: one image URL per line.
  def images_text
    (images || []).join("\n")
  end

  def images_text=(value)
    self.images = value.to_s.split(/\r?\n/).map(&:strip).reject(&:blank?)
  end

  def destination_for(device_type)
    case device_type.to_s
    when "mobile", "tablet"
      android_url.presence || ios_url.presence || website_url.presence || other_url.presence || whatsapp_channel_url.presence
    else
      website_url.presence || android_url.presence || ios_url.presence || other_url.presence || whatsapp_channel_url.presence
    end
  end

  # Destination for an explicit badge click (Google Play / App Store), as
  # opposed to #destination_for's device-based guess.
  def destination_for_platform(platform)
    case platform.to_s
    when "android" then android_url.presence
    when "ios" then ios_url.presence
    when "whatsapp" then whatsapp_channel_url.presence
    end
  end

  private

  def generate_slug
    return if slug.present?

    base = name.to_s.parameterize
    candidate = base
    n = 1
    while App.exists?(slug: candidate)
      n += 1
      candidate = "#{base}-#{n}"
    end
    self.slug = candidate
  end
end
