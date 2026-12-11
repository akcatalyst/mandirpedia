# GET /api/v1/prompt_ai/categories
class Api::V1::PromptAi::CategoriesController < Api::V1::BaseController
  include AppContentApi

  def index
    counts = ::PromptAi::Prompt.visible.group(:category_id).count

    render json: {
      categories: ::PromptAi::Category.active.ordered.map do |c|
        { name: c.name, slug: c.slug, prompts_count: counts[c.id] || 0 }
      end
    }
  end
end
