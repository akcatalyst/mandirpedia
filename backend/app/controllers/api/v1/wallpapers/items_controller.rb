# All need X-App-Key: each app only gets the wallpapers ticked for it in Admin.
# GET    /api/v1/wallpapers/items             ?type=image|live &category= &query= &featured= &sort= &liked= &device_id= &page= &per_page=
# GET    /api/v1/wallpapers/items/:uuid       ?device_id=
# POST   /api/v1/wallpapers/events            views, uses, shares
# POST   /api/v1/wallpapers/items/:uuid/like
# DELETE /api/v1/wallpapers/items/:uuid/like
# Guide: WALLPAPER.md in this folder
class Api::V1::Wallpapers::ItemsController < Api::V1::BaseController
  include WallpaperApi

  def index
    render_page(:wallpapers, with_stats_filters(type_filter(filter(visible_items))))
  end

  def show
    item = visible_items.find_by!(uuid: params[:id].to_s)
    load_likes([item])
    render json: { wallpaper: item_json(item) }
  end

  private

  def type_filter(scope)
    type = params[:type].to_s.presence_in(::Wallpaper::Item.media_types.keys)
    type ? scope.where(media_type: type) : scope
  end

  def item_json(item)
    {
      id: item.uuid,
      title: item.title,
      description: item.description,
      type: item.media_type,
      image_url: item.image_url,
      thumbnail_url: item.thumbnail_url,
      video_url: item.video_url,
      category: category_json(item.category),
      tags: item.tags,
      featured: item.featured,
      created_at: item.created_at,
      **stats_json(item)
    }
  end
end
