# Records a single landing-page visit event for a Share Page.
class Api::V1::VisitsController < Api::V1::BaseController
  # POST /api/v1/share_pages/:token/visits
  def create
    share_page = SharePage.active.find_by(token: params[:token])
    return render json: { error: "not_found" }, status: :not_found unless share_page

    return render json: { error: "visitor_id required" }, status: :unprocessable_entity if params[:visitor_id].blank?

    tracking = RequestTracking.new(request)

    visit = share_page.visits.create!(
      visitor_id: params[:visitor_id].to_s.first(64),
      referrer: params[:referrer].presence || tracking.referrer,
      user_agent: request.user_agent.to_s.first(512),
      device_type: tracking.device_type,
      browser: tracking.browser_name,
      os: tracking.os_name,
      ip_hash: tracking.ip_hash,
      is_bot: tracking.bot?,
      utm_source: params[:utm_source].presence || share_page.utm_source,
      utm_medium: params[:utm_medium].presence || share_page.utm_medium,
      utm_campaign: params[:utm_campaign].presence || share_page.utm_campaign,
      utm_content: params[:utm_content].presence || share_page.utm_content,
      utm_term: params[:utm_term].presence || share_page.utm_term,
      referral_code: params[:referral_code].presence || share_page.referral_code
    )

    render json: { id: visit.id, status: "recorded" }, status: :created
  end
end
