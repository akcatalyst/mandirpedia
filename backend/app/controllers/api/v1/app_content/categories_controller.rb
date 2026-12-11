# GET /api/v1/app_content/:app_name/categories
class Api::V1::AppContent::CategoriesController < Api::V1::AppContent::BaseController
  def index
    counts = items.where.not(category_id: nil).group(:category_id).count

    render json: {
      categories: categories.ordered.map do |c|
        { id: c.id, name: c.name, slug: c.slug, items_count: counts[c.id] || 0 }
      end
    }
  end
end
