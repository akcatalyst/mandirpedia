# Public read-only endpoint for rendering a Share Page.
# Looks up by opaque public token only — never exposes the internal DB id.
class Api::V1::SharePagesController < Api::V1::BaseController
  # GET /api/v1/share_pages/:token
  def show
    share_page = SharePage.active.find_by(token: params[:token])
    return render json: { error: "not_found" }, status: :not_found unless share_page

    render json: serialize(share_page), status: :ok
  end

  private

  def serialize(share_page)
    {
      token: share_page.token,
      title: share_page.title.presence || share_page.name,
      subtitle: share_page.subtitle,
      hero_image_url: share_page.hero_image_url,
      logo_url: share_page.logo_url,
      cta_text: share_page.cta_text,
      background_settings: share_page.background_settings,
      platform: share_page.platform,
      campaign: share_page.campaign&.name,
      apps: share_page.visible_apps.map { |spa| serialize_app(share_page, spa) }
    }
  end

  def serialize_app(share_page, spa)
    app = spa.app
    base_click_url = "/api/v1/share_pages/#{share_page.token}/apps/#{app.slug}/click"
    {
      slug: app.slug,
      name: spa.display_title,
      description: spa.display_description,
      category: app.category,
      logo_url: app.logo_url,
      images: app.images,
      featured: app.featured,
      cta_text: spa.display_cta_text,
      click_url: base_click_url,
      has_android: app.android_url.present?,
      has_ios: app.ios_url.present?,
      android_click_url: "#{base_click_url}?platform=android",
      ios_click_url: "#{base_click_url}?platform=ios",
      has_whatsapp_channel: app.whatsapp_channel_url.present?,
      whatsapp_click_url: "#{base_click_url}?platform=whatsapp"
    }
  end
end
