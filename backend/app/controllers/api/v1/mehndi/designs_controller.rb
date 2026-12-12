# GET    /api/v1/mehndi/designs             ?category= &query= &featured= &sort= &liked= &device_id= &page= &per_page=
# GET    /api/v1/mehndi/designs/:uuid       ?device_id=
# POST   /api/v1/mehndi/events              views, saves, shares   (X-App-Key)
# POST   /api/v1/mehndi/designs/:uuid/like                         (X-App-Key)
# DELETE /api/v1/mehndi/designs/:uuid/like                         (X-App-Key)
class Api::V1::Mehndi::DesignsController < Api::V1::BaseController
  include AppContentApi
  include AppContentStats

  def index
    render_page(:designs, with_stats_filters(filter(designs)))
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
      **stats_json(design)
    }
  end
end
