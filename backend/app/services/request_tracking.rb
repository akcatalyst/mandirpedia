# Derives privacy-conscious tracking attributes (device/browser/os/bot) from a
# request's User-Agent, without ever persisting the raw IP address.
class RequestTracking
  def initialize(request)
    @request = request
    @browser = Browser.new(request.user_agent.to_s)
  end

  def device_type
    return "bot" if bot?
    return "tablet" if @browser.device.tablet?
    return "mobile" if @browser.device.mobile?

    "desktop"
  end

  def browser_name
    @browser.id.to_s.presence || "unknown"
  end

  def os_name
    @browser.platform.id.to_s.presence || "unknown"
  end

  def bot?
    @browser.bot?
  end

  def ip_hash
    ip = @request.remote_ip.to_s
    return nil if ip.blank?

    salt = Rails.application.secret_key_base
    Digest::SHA256.hexdigest("#{salt}:#{ip}")
  end

  def referrer
    @request.referrer
  end
end
