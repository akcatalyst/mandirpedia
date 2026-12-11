# Records an app-click event for a Share Page, then redirects the visitor to
# the app's destination. The redirect target is ALWAYS resolved from the App
# record in our own database — never from a client-supplied URL — so this
# endpoint cannot be turned into an open redirect.
class Api::V1::ClicksController < Api::V1::BaseController
  # GET /api/v1/share_pages/:token/apps/:app_slug/click
  def redirect
    share_page = SharePage.active.find_by(token: params[:token])
    return render json: { error: "not_found" }, status: :not_found unless share_page

    share_page_app = share_page.share_page_apps.visible.joins(:app)
                                .find_by(app: { slug: params[:app_slug].to_s, active: true })

    return render json: { error: "not_found" }, status: :not_found unless share_page_app

    app = share_page_app.app
    tracking = RequestTracking.new(request)
    destination = app.destination_for_platform(params[:platform]).presence ||
                  app.destination_for(tracking.device_type)

    return render json: { error: "no_destination_configured" }, status: :unprocessable_entity if destination.blank?

    visitor_id = params[:visitor_id].to_s.first(64)
    visitor_id = SecureRandom.uuid if visitor_id.blank?

    visit = share_page.visits.where(visitor_id: visitor_id).order(created_at: :desc).first

    share_page.clicks.create!(
      app: app,
      share_page_app: share_page_app,
      visit: visit,
      visitor_id: visitor_id,
      destination_url: destination,
      utm_source: visit&.utm_source || share_page.utm_source,
      utm_medium: visit&.utm_medium || share_page.utm_medium,
      utm_campaign: visit&.utm_campaign || share_page.utm_campaign,
      utm_content: visit&.utm_content || share_page.utm_content,
      utm_term: visit&.utm_term || share_page.utm_term,
      referral_code: visit&.referral_code || share_page.referral_code
    )

    redirect_to destination, allow_other_host: true, status: :found
  end
end
