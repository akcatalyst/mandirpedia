# e.g. "Portrait" in the Prompt AI app.
class PromptAi::Category < ApplicationRecord
  include AppCategory

  has_many :prompts, class_name: "PromptAi::Prompt", dependent: :nullify
end
