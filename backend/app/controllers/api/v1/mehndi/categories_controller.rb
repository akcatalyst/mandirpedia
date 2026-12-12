# GET  /api/v1/mehndi/categories              ?sort=default|popular|trending
# POST /api/v1/mehndi/categories/:slug/events  { type: "open" }   (X-App-Key)
# Guide: docs/apps/POPULARITY_API.md
class Api::V1::Mehndi::CategoriesController < Api::V1::BaseController
  include AppContentApi
  include AppContentStats

  def index
    render_categories(:designs_count)
  end

  private

  def item_class = ::Mehndi::Design

  def use_name = "save"
end
