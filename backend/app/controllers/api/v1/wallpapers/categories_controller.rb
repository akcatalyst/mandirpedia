# All need X-App-Key.
# GET  /api/v1/wallpapers/categories               ?sort=default|popular|trending
# POST /api/v1/wallpapers/categories/:slug/events  { type: "open" }
# Guide: WALLPAPER.md in this folder
class Api::V1::Wallpapers::CategoriesController < Api::V1::BaseController
  include WallpaperApi

  def index
    render_categories(:wallpapers_count)
  end
end
