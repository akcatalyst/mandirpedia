# GET /api/v1/app_content/:app_name/items            ?category= &query= &featured= &page= &per_page=
# GET /api/v1/app_content/:app_name/items/:id
# GET /api/v1/app_content/:app_name/items/:id/image
class Api::V1::AppContent::ItemsController < Api::V1::AppContent::BaseController
  DEFAULT_PER_PAGE = 20
  MAX_PER_PAGE = 50
  MAX_PAGE = 10_000

  def index
    scope = filtered_items
    total = scope.count
    page = params[:page].to_s.to_i.clamp(1, MAX_PAGE)
    per_page = params[:per_page].present? ? params[:per_page].to_s.to_i.clamp(1, MAX_PER_PAGE) : DEFAULT_PER_PAGE
    records = scope.ordered.includes(:category).with_attached_image.offset((page - 1) * per_page).limit(per_page)

    render json: {
      items: records.map { |item| item_json(item) },
      page: page,
      per_page: per_page,
      total: total,
      has_more: page * per_page < total
    }
  end

  def show
    render json: { item: item_json(items.find(params[:id])) }
  end

  # Served under /api because the live site only forwards /api and /admin to
  # Rails. image_url carries ?v=, which changes with the file, so it caches well.
  def image
    item = items.find(params[:id])
    raise ActiveRecord::RecordNotFound unless item.image.attached?

    data = item.image.download
    expires_in 30.days, public: true
    send_data data, type: item.image.content_type, disposition: "inline"
  rescue ActiveStorage::FileNotFoundError
    render_error("not_found", "Image file is missing.", :not_found)
  end

  private

  def filtered_items
    scope = items
    scope = scope.where(app_content_categories: { slug: params[:category].to_s }) if params[:category].present?
    scope = scope.search(params[:query].to_s) if params[:query].present?
    scope = scope.featured if params[:featured].to_s == "true"
    scope
  end

  def item_json(item)
    {
      id: item.id,
      title: item.title,
      description: item.description,
      prompt: item.prompt,
      ai_tool: item.ai_tool,
      image_url: image_url_for(item),
      category: item.category && { id: item.category.id, name: item.category.name, slug: item.category.slug },
      tags: item.tags,
      featured: item.featured,
      created_at: item.created_at
    }
  end

  # An uploaded image wins over an outside link.
  def image_url_for(item)
    return item.image_url unless item.image.attached?

    base = ENV["PUBLIC_API_URL"].presence&.delete_suffix("/") || request.base_url
    "#{base}/api/v1/app_content/#{params[:app_name]}/items/#{item.id}/image?v=#{item.image.blob.id}"
  end
end
