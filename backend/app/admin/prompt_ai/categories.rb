# Admin → Prompt AI → Categories
ActiveAdmin.register PromptAi::Category, as: "Prompt Category" do
  menu parent: "Prompt AI", label: "Categories", priority: 2
  permit_params :name, :slug, :active, :display_order
  config.filters = false
  config.sort_order = "display_order_asc"

  index title: "Prompt AI: Categories" do
    selectable_column
    id_column
    column :name
    column :slug
    column("Prompts") { |category| category.prompts.count }
    column :active
    column :display_order
    actions
  end

  form do |f|
    f.semantic_errors
    f.inputs do
      f.input :name
      f.input :slug, hint: "English letters, used by the app. Leave blank to create it for you."
      f.input :active, hint: "Off = this category and everything in it is hidden"
      f.input :display_order, hint: "Lower numbers show first"
    end
    f.actions
  end

  show title: :name do
    attributes_table do
      row :name
      row :slug
      row("Prompts") { |category| category.prompts.count }
      row :active
      row :display_order
    end
  end
end
