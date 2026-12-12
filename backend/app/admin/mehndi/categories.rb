# Admin → Mehndi Design → Categories
ActiveAdmin.register Mehndi::Category, as: "Mehndi Category" do
  menu parent: "Mehndi Design", label: "Categories", priority: 2
  permit_params :name, :slug, :active, :display_order, :group, :icon, :icon_url
  config.filters = false
  config.sort_order = "display_order_asc"

  index title: "Mehndi Design: Categories" do
    selectable_column
    id_column
    column("Icon") { |category| image_tag(category.icon_url, height: 40, loading: "lazy", alt: "") if category.icon_url.present? }
    column :name
    column :slug
    column :group
    column("Designs") { |category| category.designs.count }
    column("Opens", sortable: :opens_count) { |category| number_with_delimiter(category.opens_count) }
    column :active
    column :display_order
    actions
  end

  form html: { multipart: true } do |f|
    f.semantic_errors
    f.inputs do
      f.input :name
      f.input :slug, hint: "English letters, used by the app. Leave blank to create it for you."
      f.input :group, hint: "Optional section heading in the app, e.g. \"Love & Wedding\". Empty = the app groups it itself.",
                      input_html: { list: "category-groups" }
      li { datalist(id: "category-groups") { f.object.class.groups.each { |g| option(value: g) } } }
      f.input :icon, as: :file, label: "Icon",
                     hint: "Optional picture: JPG, PNG or WebP up to 2 MB. Empty = the app uses the newest item's picture. " \
                           "#{'Leave empty to keep the current one.' if f.object.icon_url.present?}"
      f.input :icon_url, label: "Or icon link", hint: "Filled in for you when you upload. Clear it to remove the icon."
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
      row :group
      row("Icon") { |category| image_tag(category.icon_url, height: 80, alt: "") if category.icon_url.present? }
      row("Opened in the app") { |category| number_with_delimiter(category.opens_count) }
      row("Trending score (opens, last 7 days)") { |category| category.trending_score.round(1) }
      row :active
      row :display_order
    end
  end
end
