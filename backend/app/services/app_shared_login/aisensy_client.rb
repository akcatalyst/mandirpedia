require "net/http"

# Sends WhatsApp template messages through AiSensy's API campaign endpoint.
#
# Setup in AiSensy:
#   1. Create an "Authentication" template with {{1}} in the body and a
#      Copy Code button, and get it approved.
#   2. Create an API Campaign using that template and set it live.
#   3. Put the campaign name in Admin → App Login Settings (or AISENSY_CAMPAIGN_NAME),
#      and the API key in AISENSY_API_KEY.
#
# Open the campaign's "Test Campaign" script in AiSensy to check the payload
# shape; set AISENSY_OTP_BUTTON=false if your template has no Copy Code button.
class AppSharedLogin::AisensyClient
  ENDPOINT = URI("https://backend.aisensy.com/campaign/t1/api/v2")

  class Error < StandardError; end

  def self.configured?
    ENV["AISENSY_API_KEY"].present?
  end

  def initialize(api_key: ENV["AISENSY_API_KEY"])
    @api_key = api_key
  end

  # phone: digits with country code, e.g. "919876543210"
  def send_otp(phone:, code:, campaign_name:, user_name: "User")
    raise Error, "AISENSY_API_KEY is not set" if @api_key.blank?
    raise Error, "AiSensy campaign name is not set" if campaign_name.blank?

    payload = {
      apiKey: @api_key,
      campaignName: campaign_name,
      destination: phone,
      userName: user_name,
      templateParams: [code]
    }
    if ENV.fetch("AISENSY_OTP_BUTTON", "true") != "false"
      payload[:buttons] = [{
        type: "button",
        sub_type: "url",
        index: 0,
        parameters: [{ type: "text", text: code }]
      }]
    end

    response = Net::HTTP.start(ENDPOINT.host, ENDPOINT.port, use_ssl: true,
                               open_timeout: 5, read_timeout: 10) do |http|
      request = Net::HTTP::Post.new(ENDPOINT, "Content-Type" => "application/json")
      request.body = payload.to_json
      http.request(request)
    end

    unless response.is_a?(Net::HTTPSuccess)
      raise Error, "AiSensy returned #{response.code}: #{response.body.to_s.truncate(300)}"
    end

    true
  rescue Net::OpenTimeout, Net::ReadTimeout, SocketError, Errno::ECONNREFUSED => e
    raise Error, "Could not reach AiSensy: #{e.class}"
  end
end
