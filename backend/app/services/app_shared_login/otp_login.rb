# Passwordless login with a one-time code sent by email or WhatsApp.
#
#   AppSharedLogin::OtpLogin.new(app_setting:, ip:).request_code(method: "email", identifier: "a@b.com")
#   AppSharedLogin::OtpLogin.new(app_setting:, ip:).verify(method: "email", identifier: "a@b.com", code: "123456")
#
# Raises AppSharedLogin::OtpLogin::Error with a machine-readable `code` and an HTTP `status`.
class AppSharedLogin::OtpLogin
  RESEND_COOLDOWN = 60.seconds
  MAX_PER_IDENTIFIER_PER_HOUR = 5
  MAX_PER_IP_PER_HOUR = 20
  EMAIL_FORMAT = URI::MailTo::EMAIL_REGEXP

  class Error < StandardError
    attr_reader :code, :status, :retry_after

    def initialize(code, message, status: :unprocessable_entity, retry_after: nil)
      super(message)
      @code = code
      @status = status
      @retry_after = retry_after
    end
  end

  def initialize(app_setting:, ip: nil)
    @app = app_setting
    @ip = ip
  end

  def request_code(method:, identifier:)
    method = check_method!(method)
    identifier = normalize!(method, identifier)
    check_limits!(method, identifier)

    code = LoginOtp.generate_code
    otp = LoginOtp.transaction do
      # Only the newest code works.
      LoginOtp.usable.where(identifier: identifier, channel: method).update_all(consumed_at: Time.current)
      LoginOtp.create!(
        app_name: @app.app_name,
        channel: method,
        identifier: identifier,
        code_digest: LoginOtp.digest(identifier, code),
        expires_at: LoginOtp::TTL.from_now,
        ip: @ip
      )
    end

    deliver!(method, identifier, code, otp)
    { identifier: identifier, expires_in: LoginOtp::TTL.to_i, resend_in: RESEND_COOLDOWN.to_i }
  end

  # Returns the signed-in User.
  def verify(method:, identifier:, code:)
    method = check_method!(method)
    identifier = normalize!(method, identifier)

    otp = LoginOtp.usable.where(identifier: identifier, channel: method, app_name: @app.app_name)
                  .order(created_at: :desc).first
    raise Error.new("otp_invalid", "Code is wrong or has expired. Please request a new one.") unless otp

    unless otp.attempts_left?
      otp.consume!
      raise Error.new("otp_too_many_attempts", "Too many wrong tries. Please request a new code.")
    end

    unless otp.matches?(code.to_s.strip)
      otp.increment!(:attempts)
      raise Error.new("otp_invalid", "Code is wrong or has expired. Please request a new one.")
    end

    otp.consume!
    sign_in_user!(method, identifier)
  end

  private

  def check_method!(method)
    method = method.to_s
    unless AppSource::LOGIN_METHODS.key?(method.to_sym)
      raise Error.new("invalid_method", "Login method must be email or whatsapp.")
    end
    unless @app.method_enabled?(method)
      raise Error.new("method_disabled", "#{method.titleize} login is not available in this app.", status: :forbidden)
    end
    method
  end

  def normalize!(method, identifier)
    if method == "email"
      email = identifier.to_s.strip.downcase
      raise Error.new("invalid_email", "Please enter a valid email address.") unless email.match?(EMAIL_FORMAT)
      email
    else
      User.normalize_phone(identifier) ||
        raise(Error.new("invalid_phone", "Please enter a valid WhatsApp number with country code."))
    end
  end

  def check_limits!(method, identifier)
    recent = LoginOtp.where(identifier: identifier, channel: method)

    last = recent.order(created_at: :desc).first
    if last && last.created_at > RESEND_COOLDOWN.ago
      wait = (last.created_at + RESEND_COOLDOWN - Time.current).ceil
      raise Error.new("otp_cooldown", "Please wait #{wait} seconds before asking for a new code.",
                      status: :too_many_requests, retry_after: wait)
    end

    if recent.since(1.hour.ago).count >= MAX_PER_IDENTIFIER_PER_HOUR
      raise Error.new("otp_rate_limited", "Too many codes requested. Please try again in an hour.",
                      status: :too_many_requests, retry_after: 3600)
    end

    if @ip.present? && LoginOtp.where(ip: @ip).since(1.hour.ago).count >= MAX_PER_IP_PER_HOUR
      raise Error.new("otp_rate_limited", "Too many codes requested. Please try again later.",
                      status: :too_many_requests, retry_after: 3600)
    end
  end

  # Sent inline (not in a background job) so the code is never written to the
  # job queue table, and so the app hears right away if sending failed.
  def deliver!(method, identifier, code, otp)
    if method == "email"
      deliver_email!(identifier, code)
    else
      deliver_whatsapp!(identifier, code)
    end
  rescue Error
    otp.consume!
    raise
  rescue StandardError => e
    otp.consume!
    Rails.logger.error("[OtpLogin] #{method} delivery failed for app=#{@app.app_name}: #{e.class}: #{e.message}")
    raise Error.new("delivery_failed", "We couldn't send the code right now. Please try again.",
                    status: :bad_gateway)
  end

  def deliver_email!(email, code)
    if Rails.env.development? && ENV["SMTP_USERNAME"].blank?
      Rails.logger.info("[OtpLogin][dev] Email OTP for #{email} (#{@app.app_name}): #{code}")
      return
    end
    OtpMailer.with(app_setting: @app, email: email, code: code).login_code.deliver_now
  end

  def deliver_whatsapp!(phone, code)
    if Rails.env.development? && !AppSharedLogin::AisensyClient.configured?
      Rails.logger.info("[OtpLogin][dev] WhatsApp OTP for +#{phone} (#{@app.app_name}): #{code}")
      return
    end
    campaign = @app.aisensy_campaign_name.presence || ENV["AISENSY_CAMPAIGN_NAME"]
    AppSharedLogin::AisensyClient.new.send_otp(phone: phone, code: code, campaign_name: campaign)
  end

  def sign_in_user!(method, identifier)
    tries ||= 0
    user = find_or_create_user!(method, identifier)

    membership = AppUser.find_or_create_by!(user: user, app_name: @app.app_name)
    if membership.blocked?
      raise Error.new("blocked", "Your account is blocked in this app. Please contact support.", status: :forbidden)
    end
    membership.record_sign_in!(method)

    user
  rescue ActiveRecord::RecordNotUnique
    # Two verifies raced to create the same user or membership; the row exists now.
    tries += 1
    retry if tries < 2
    raise
  end

  def find_or_create_user!(method, identifier)
    attribute = method == "email" ? :email : :phone
    User.find_by(attribute => identifier) || User.create!(
      attribute => identifier,
      password: SecureRandom.base58(32),
      signup_app: @app.app_name,
      role: :user
    )
  end
end
