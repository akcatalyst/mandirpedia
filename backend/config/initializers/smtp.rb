# Outgoing email through Brevo's free SMTP (300 emails/day).
# Set SMTP_USERNAME and SMTP_PASSWORD (Brevo → SMTP & API → SMTP tab) and
# MAIL_FROM (a sender address verified in Brevo). Without them, development
# logs OTP codes instead of emailing them.
if ENV["SMTP_USERNAME"].present?
  ActiveSupport.on_load(:action_mailer) do
    self.delivery_method = :smtp
    self.raise_delivery_errors = true
    self.smtp_settings = {
      address: ENV.fetch("SMTP_ADDRESS", "smtp-relay.brevo.com"),
      port: ENV.fetch("SMTP_PORT", 587).to_i,
      user_name: ENV["SMTP_USERNAME"],
      password: ENV["SMTP_PASSWORD"],
      authentication: :login,
      enable_starttls_auto: true,
      open_timeout: 5,
      read_timeout: 10
    }
  end
end
