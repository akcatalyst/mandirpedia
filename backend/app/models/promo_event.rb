# One thing a user did with a promo banner: saw it, tapped it, closed it, or
# installed the promoted app because of it. Written by the promos API.
class PromoEvent < ApplicationRecord
  belongs_to :promo_banner

  enum :kind, { view: 0, click: 1, close: 2, install: 3 }
  enum :platform, { unknown: 0, android: 1, ios: 2 }, prefix: true

  validates :device_hash, presence: true

  # The app's random install id, hashed so the table never holds the raw id.
  def self.hash_device(device_id)
    Digest::SHA256.hexdigest("#{device_id}|#{Rails.application.secret_key_base}")[0, 32]
  end

  # { banner_id => { "view" => n, "click" => n, ... } } for the admin list.
  def self.totals_by_banner(banner_ids, since:)
    where(promo_banner_id: banner_ids, created_at: since..)
      .group(:promo_banner_id, :kind).count
      .each_with_object(Hash.new { |h, k| h[k] = Hash.new(0) }) { |((id, kind), n), out| out[id][kind] = n }
  end

  def self.ransackable_attributes(auth_object = nil)
    %w[id promo_banner_id kind host_app platform app_version created_at]
  end

  def self.ransackable_associations(auth_object = nil) = %w[promo_banner]
end
