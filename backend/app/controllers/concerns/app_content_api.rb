# Shared by the public Mehndi and Prompt AI APIs: errors, paging, filters, images.
module AppContentApi
  extend ActiveSupport::Concern

  DEFAULT_PER_PAGE = 20
  MAX_PER_PAGE = 50
  MAX_PAGE = 10_000

  included do
    include RequestLimits

    # One list page loads many images, so images get their own, higher limit.
    limit_requests to: 300, within: 1.minute, name: "read", unless: -> { action_name == "image" }
    limit_requests to: 1500, within: 1.minute, name: "image", unless: -> { action_name != "image" }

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
    records = scope.ordered.includes(:category).with_attached_image.offset((page - 1) * per_page).limit(per_page)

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

  # Served under /api because the live site only forwards /api and /admin to
  # Rails. image_url carries ?v=, which changes with the file, so it caches well.
  def send_image(record)
    raise ActiveRecord::RecordNotFound unless record.image.attached?

    data = record.image.download
    expires_in 30.days, public: true
    send_data data, type: record.image.content_type, disposition: "inline"
  rescue ActiveStorage::FileNotFoundError
    raise ActiveRecord::RecordNotFound
  end

  # An uploaded image wins over an outside link.
  def image_url_for(record)
    return record.image_url unless record.image.attached?

    base = ENV["PUBLIC_API_URL"].presence&.delete_suffix("/") || request.base_url
    "#{base}/api/v1/#{controller_path.delete_prefix('api/v1/')}/#{record.uuid}/image?v=#{image_version(record)}"
  end

  # Changes whenever the image is replaced.
  def image_version(record)
    Digest::SHA256.hexdigest(record.image.blob.key).first(10)
  end

  def category_json(category)
    category && { name: category.name, slug: category.slug }
  end
end
