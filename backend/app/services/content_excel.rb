# Excel import and export for Mehndi designs and AI prompts.
module ContentExcel
  HELP = {
    "id" => "Leave blank to add a new one. Keep it to update an existing one.",
    "title" => "Required.",
    "prompt" => "Required. The text users copy.",
    "ai_tool" => "e.g. ChatGPT, Gemini, Midjourney.",
    "category" => "e.g. Bridal. New categories are created for you.",
    "image" => "A file name from your ZIP (bridal1.jpg) or a direct image link. Blank keeps the current image.",
    "description" => "Optional.",
    "tags" => "Separate with commas, e.g. bridal, full hand.",
    "published" => "yes or no. Only yes shows in the app.",
    "featured" => "yes or no.",
    "display_order" => "Whole number. Lower shows first.",
    "try_on_image" => "Mehndi only, optional. Transparent PNG/WebP of just the design: a file name from your ZIP or a direct link. Blank keeps the current one.",
    "placement" => "Mehndi only, needed with try_on_image: #{MehndiTryOn::PLACEMENTS.keys.join(', ')}."
  }.freeze

  def self.columns(item_class)
    HELP.keys.select do |c|
      %w[id category image tags].include?(c) || item_class.column_names.include?(c) ||
        (c == "try_on_image" && item_class.column_names.include?("overlay_url"))
    end
  end
end
