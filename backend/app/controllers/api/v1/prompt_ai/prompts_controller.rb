# GET /api/v1/prompt_ai/prompts            ?category= &query= &featured= &page= &per_page=
# GET /api/v1/prompt_ai/prompts/:uuid
# GET /api/v1/prompt_ai/prompts/:uuid/image
class Api::V1::PromptAi::PromptsController < Api::V1::BaseController
  include AppContentApi

  def index
    render_page(:prompts, filter(prompts))
  end

  def show
    render json: { prompt: item_json(prompts.find_by!(uuid: params[:id].to_s)) }
  end

  def image
    send_image(prompts.find_by!(uuid: params[:id].to_s))
  end

  private

  def prompts
    ::PromptAi::Prompt.visible
  end

  def item_json(prompt)
    {
      id: prompt.uuid,
      title: prompt.title,
      description: prompt.description,
      prompt: prompt.prompt,
      ai_tool: prompt.ai_tool,
      image_url: image_url_for(prompt),
      category: category_json(prompt.category),
      tags: prompt.tags,
      featured: prompt.featured,
      created_at: prompt.created_at
    }
  end
end
