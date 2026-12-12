# Login options for one app. Each app sends its client_key in the
# X-App-Key header; the enabled flags decide which login buttons it shows.
class AppAuthSetting < ApplicationRecord
  enum :app_name, AppSource::APPS, validate: true

  before_validation :generate_client_key, on: :create

  validates :app_name, uniqueness: true
  validates :display_name, presence: true
  validates :client_key, presence: true, uniqueness: true

  scope :active, -> { where(active: true) }

  def self.ransackable_attributes(auth_object = nil)
    %w[id app_name display_name email_otp_enabled whatsapp_otp_enabled active created_at]
  end

  def login_methods
    methods = []
    methods << "email" if email_otp_enabled?
    methods << "whatsapp" if whatsapp_otp_enabled?
    methods
  end

  def method_enabled?(method)
    login_methods.include?(method.to_s)
  end

  def regenerate_client_key!
    update!(client_key: self.class.new_client_key)
  end

  def self.new_client_key
    SecureRandom.hex(16)
  end

  private

  def generate_client_key
    self.client_key = self.class.new_client_key if client_key.blank?
  end
end
