# One AI prompt in the Prompt AI app.
class PromptAi::Prompt < ApplicationRecord
  include AppItem

  belongs_to :category, class_name: "PromptAi::Category", optional: true

  validates :prompt, presence: true

  def self.search_columns = super + %w[prompt]

  def self.ransackable_attributes(auth_object = nil) = super + %w[ai_tool]
end
