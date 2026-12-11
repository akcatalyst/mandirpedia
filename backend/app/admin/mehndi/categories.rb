# Admin → Mehndi Design → Categories
ActiveAdmin.register Mehndi::Category, as: "Mehndi Category" do
  menu parent: "Mehndi Design", label: "Categories", priority: 2
  permit_params :name, :slug, :active, :display_order
  config.filters = false
  config.sort_order = "display_order_asc"

  index title: "Mehndi Design: Categories" do
    selectable_column
    id_column
    column :name
    column :slug
    column("Designs") { |category| category.designs.count }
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
      row("Designs") { |category| category.designs.count }
      row :active
      row :display_order
    end
  end
end
