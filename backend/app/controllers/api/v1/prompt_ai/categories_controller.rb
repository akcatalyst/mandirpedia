# GET  /api/v1/prompt_ai/categories              ?sort=default|popular|trending
# POST /api/v1/prompt_ai/categories/:slug/events  { type: "open" }   (X-App-Key)
# Guide: docs/apps/POPULARITY_API.md
class Api::V1::PromptAi::CategoriesController < Api::V1::BaseController
  include AppContentApi
  include AppContentStats

  def index
    render_categories(:prompts_count)
  end

  private

  def item_class = ::PromptAi::Prompt

  def use_name = "copy"
end
