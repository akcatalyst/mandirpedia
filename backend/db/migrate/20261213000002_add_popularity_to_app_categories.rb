# Categories in the Mehndi and Prompt AI apps: a section heading (group) and a
# picture (icon) set in Admin, and how often people open them, for the
# popular / trending category order. Guide: docs/apps/POPULARITY_API.md
class AddPopularityToAppCategories < ActiveRecord::Migration[8.0]
  def change
    %i[mehndi_categories prompt_ai_categories].each do |table|
      change_table table, bulk: true do |t|
        t.string :group                 # e.g. "Love & Wedding"; nil = the app groups them itself
        t.string :icon_url
        t.string :icon_file_id
        t.string :icon_provider
        t.integer :opens_count, null: false, default: 0
        t.float :trending_score, null: false, default: 0 # category opens only, last 7 days
      end
    end
  end
end
