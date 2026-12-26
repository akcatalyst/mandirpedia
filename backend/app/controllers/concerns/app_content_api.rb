# Shared by the Mehndi, Prompt AI and Wallpapers APIs: errors, paging, filters, limits.
module AppContentApi
  extend ActiveSupport::Concern

  DEFAULT_PER_PAGE = 20
  MAX_PER_PAGE = 50
  MAX_PAGE = 10_000

  included do
    include RequestLimits

    limit_requests to: 300, within: 1.minute, name: "read"

    rescue_from ActiveRecord::RecordNotFound do
      render json: { error: { code: "not_found", message: "Not found." } }, status: :not_found
    end
  end

  private

  # Renders { key => [...], page:, per_page:, total:, has_more: }
  def render_page(key, scope)
    total = scope.count
    page = params[:page].to_s.to_i.clamp(1, MAX_PAGE)
    per_page = params[:per_page].present? ? params[:per_page].to_s.to_i.clamp(1, MAX_PER_PAGE) : DEFAULT_PER_PAGE
    scope = scope.ordered if scope.order_values.empty?
    records = scope.includes(:category).offset((page - 1) * per_page).limit(per_page).to_a
    load_likes(records) if respond_to?(:load_likes, true)

    render json: {
      key => records.map { |record| item_json(record) },
      page: page,
      per_page: per_page,
      total: total,
      has_more: page * per_page < total
    }
  end

  # ?category= &query= &featured=
  def filter(scope)
    scope = scope.joins(:category).merge(category_class(scope).where(slug: params[:category].to_s)) if params[:category].present?
    scope = scope.search(params[:query].to_s) if params[:query].present?
    scope = scope.featured if params[:featured].to_s == "true"
    scope
  end

  def category_class(scope)
    scope.klass.reflect_on_association(:category).klass
  end

  def category_json(category)
    category && { name: category.name, slug: category.slug }
  end
end
