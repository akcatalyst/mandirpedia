# Limits how many requests one IP address can make.
#
# Keep browsing limits generous: Indian mobile networks put many users behind
# one IP. Loopback is skipped because our own website calls Rails from there.
module RequestLimits
  extend ActiveSupport::Concern

  class_methods do
    def limit_requests(to:, within:, **options)
      rate_limit(to: to, within: within, unless: [:loopback_request?, *options.delete(:unless)],
                 with: -> { render_too_many_requests(within) }, **options)
    end
  end

  private

  def loopback_request?
    request.remote_ip.in?(%w[127.0.0.1 ::1])
  end

  def render_too_many_requests(within)
    message = "Too many requests. Please try again in a few minutes."
    response.set_header("Retry-After", within.to_i.to_s)

    if request.path.start_with?("/api/")
      render json: { error: { code: "too_many_requests", message: message } }, status: :too_many_requests
    else
      render plain: message, status: :too_many_requests
    end
  end
end
