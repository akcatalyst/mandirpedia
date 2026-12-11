# GET /api/v1/mehndi/designs            ?category= &query= &featured= &page= &per_page=
# GET /api/v1/mehndi/designs/:uuid
class Api::V1::Mehndi::DesignsController < Api::V1::BaseController
  include AppContentApi

  def index
    render_page(:designs, filter(designs))
  end

  def show
    render json: { design: item_json(designs.find_by!(uuid: params[:id].to_s)) }
  end

  private

  def designs
    ::Mehndi::Design.visible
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
      created_at: design.created_at
    }
  end
end
