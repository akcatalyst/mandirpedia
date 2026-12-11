# GET /api/v1/mehndi/categories
class Api::V1::Mehndi::CategoriesController < Api::V1::BaseController
  include AppContentApi

  def index
    counts = ::Mehndi::Design.visible.group(:category_id).count

    render json: {
      categories: ::Mehndi::Category.active.ordered.map do |c|
        { name: c.name, slug: c.slug, designs_count: counts[c.id] || 0 }
      end
    }
  end
end
