# GET    /api/v1/mehndi/designs             ?category= &query= &featured= &sort= &liked= &device_id= &page= &per_page=
#                                            &try_on=true &body_part=hand|foot &placement=   (AR try-on)
# GET    /api/v1/mehndi/designs/:uuid       ?device_id=
# POST   /api/v1/mehndi/events              views, saves, shares   (X-App-Key)
# POST   /api/v1/mehndi/designs/:uuid/like                         (X-App-Key)
# DELETE /api/v1/mehndi/designs/:uuid/like                         (X-App-Key)
class Api::V1::Mehndi::DesignsController < Api::V1::BaseController
  include AppContentApi
  include AppContentStats

  def index
    render_page(:designs, with_stats_filters(try_on_filter(filter(designs))))
  end

  def show
    design = designs.find_by!(uuid: params[:id].to_s)
    load_likes([design])
    render json: { design: item_json(design) }
  end

  private

  def designs
    ::Mehndi::Design.visible
  end

  def item_class = ::Mehndi::Design

  def use_name = "save"

  # ?try_on=true: only designs with a try-on image. ?body_part=hand|foot and
  # ?placement=full_palm narrow it further (both imply try_on).
  def try_on_filter(scope)
    placement = params[:placement].to_s.presence_in(::MehndiTryOn::PLACEMENTS.keys)
    body_part = params[:body_part].to_s.presence_in(%w[hand foot])
    return scope unless params[:try_on].to_s == "true" || placement || body_part

    scope = scope.try_on_ready
    scope = scope.where(placement: placement) if placement
    feet = ::MehndiTryOn::FOOT_PLACEMENTS
    scope = body_part == "foot" ? scope.where(placement: feet) : scope.where.not(placement: feet) if body_part
    scope
  end

  def item_json(design)
    {
      id: design.uuid,
      title: design.title,
      description: design.description,
      image_url: design.image_url,
      thumbnail_url: design.thumbnail_url,
      category: category_json(design.category),
      tags: design.tags,
      featured: design.featured,
      created_at: design.created_at,
      try_on: design.try_on_json,
      **stats_json(design)
    }
  end
end
