# A one-time login code sent by email or WhatsApp. Only an HMAC of the code
# is stored, so a database leak does not reveal live codes.
class LoginOtp < ApplicationRecord
  CODE_LENGTH = 6
  TTL = 10.minutes
  MAX_ATTEMPTS = 5

  enum :app_name, AppSource::APPS, validate: true
  enum :channel, AppSource::LOGIN_METHODS, prefix: true, validate: true

  scope :usable, -> { where(consumed_at: nil).where("expires_at > ?", Time.current) }
  scope :since, ->(time) { where("created_at > ?", time) }

  def self.ransackable_attributes(auth_object = nil)
    %w[id app_name channel identifier attempts consumed_at expires_at ip created_at]
  end

  def self.generate_code
    SecureRandom.random_number(10**CODE_LENGTH).to_s.rjust(CODE_LENGTH, "0")
  end

  def self.digest(identifier, code)
    OpenSSL::HMAC.hexdigest("SHA256", Rails.application.secret_key_base, "#{identifier}:#{code}")
  end

  def matches?(code)
    ActiveSupport::SecurityUtils.secure_compare(code_digest, self.class.digest(identifier, code.to_s))
  end

  def attempts_left?
    attempts < MAX_ATTEMPTS
  end

  def consume!
    update!(consumed_at: Time.current)
  end
end
