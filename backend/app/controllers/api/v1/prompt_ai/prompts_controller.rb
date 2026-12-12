# GET    /api/v1/prompt_ai/prompts             ?category= &query= &featured= &sort= &liked= &device_id= &page= &per_page=
# GET    /api/v1/prompt_ai/prompts/:uuid       ?device_id=
# POST   /api/v1/prompt_ai/events              views, copies, shares   (X-App-Key)
# POST   /api/v1/prompt_ai/prompts/:uuid/like                          (X-App-Key)
# DELETE /api/v1/prompt_ai/prompts/:uuid/like                          (X-App-Key)
class Api::V1::PromptAi::PromptsController < Api::V1::BaseController
  include AppContentApi
  include AppContentStats

  def index
    render_page(:prompts, with_stats_filters(filter(prompts)))
  end

  def show
    prompt = prompts.find_by!(uuid: params[:id].to_s)
    load_likes([prompt])
    render json: { prompt: item_json(prompt) }
  end

  private

  def prompts
    ::PromptAi::Prompt.visible
  end

  def item_class = ::PromptAi::Prompt

  def use_name = "copy"

  def item_json(prompt)
    {
      id: prompt.uuid,
      title: prompt.title,
      description: prompt.description,
      prompt: prompt.prompt,
      ai_tool: prompt.ai_tool,
      image_url: prompt.image_url,
      thumbnail_url: prompt.thumbnail_url,
      category: category_json(prompt.category),
      tags: prompt.tags,
      featured: prompt.featured,
      created_at: prompt.created_at,
      **stats_json(prompt)
    }
  end
end
