# Admin pages for each app's content. One entry here = one menu in the panel.
[
  { app: :mehndi_design, menu: "Mehndi Design", item: "Mehndi Item", category: "Mehndi Category", label: "Designs", prompt: false },
  { app: :prompt_ai, menu: "Prompt AI", item: "Prompt Item", category: "Prompt Category", label: "Prompts", prompt: true }
].each do |cfg|
  ActiveAdmin.register AppContent::Item, as: cfg[:item] do
    menu parent: cfg[:menu], label: cfg[:label], priority: 1
    config.sort_order = "id_desc"

    permit_params do
      fields = %i[title category_id description image image_url tags_text published featured display_order]
      fields += %i[prompt ai_tool] if cfg[:prompt]
      fields
    end

    # Every list, edit, delete and create stays inside this one app.
    controller do
      define_method(:scoped_collection) do
        AppContent::Item.where(app_name: cfg[:app]).includes(:category).with_attached_image
      end
    end

    scope :all, default: true
    scope :published
    scope :hidden
    scope :featured

    filter :title
    filter :category_id, as: :select, label: "Category",
                         collection: -> { AppContent::Category.where(app_name: cfg[:app]).ordered.pluck(:name, :id) }
    filter :ai_tool if cfg[:prompt]
    filter :published
    filter :featured
    filter :created_at

    member_action :image, method: :get do
      if resource.image.attached?
        send_data resource.image.download, type: resource.image.content_type, disposition: "inline"
      else
        head :not_found
      end
    rescue ActiveStorage::FileNotFoundError
      head :not_found
    end

    batch_action(:publish) do |ids|
      scoped_collection.where(id: ids).update_all(published: true, updated_at: Time.current)
      redirect_to collection_path, notice: "#{ids.size} published."
    end

    batch_action(:hide) do |ids|
      scoped_collection.where(id: ids).update_all(published: false, updated_at: Time.current)
      redirect_to collection_path, notice: "#{ids.size} hidden."
    end

    index title: "#{cfg[:menu]}: #{cfg[:label]}" do
      selectable_column
      id_column
      column("Image") do |item|
        src = item.image.attached? ? "#{resource_path(item)}/image" : item.image_url
        image_tag(src, height: 60, loading: "lazy", alt: "") if src.present?
      end
      column :title
      column("Category") { |item| item.category&.name }
      column :ai_tool if cfg[:prompt]
      column :published
      column :featured
      column :display_order
      column :created_at
      actions
    end

    form html: { multipart: true } do |f|
      f.semantic_errors
      f.inputs "Details" do
        f.input :title
        f.input :category_id, as: :select, label: "Category",
                              collection: AppContent::Category.where(app_name: cfg[:app]).ordered.pluck(:name, :id)
        if cfg[:prompt]
          f.input :prompt, input_html: { rows: 6 }, hint: "The text users copy"
          f.input :ai_tool, label: "AI tool", hint: "e.g. ChatGPT, Gemini, Midjourney"
        end
        f.input :description, input_html: { rows: 3 }
        f.input :tags_text, label: "Tags", hint: "Separate with commas, e.g. bridal, full hand"
      end
      f.inputs "Image" do
        f.input :image, as: :file, hint: "JPG, PNG or WebP, up to 5 MB. #{'Leave empty to keep the current image.' if f.object.persisted?}"
        f.input :image_url, label: "Or image link", hint: "Used only when no image is uploaded"
      end
      f.inputs "Visibility" do
        f.input :published, hint: "Off = hidden from the app"
        f.input :featured
        f.input :display_order, hint: "Lower numbers show first"
      end
      f.actions
    end

    show title: :title do
      attributes_table do
        row("Image") do |item|
          src = item.image.attached? ? "#{resource_path(item)}/image" : item.image_url
          image_tag(src, style: "max-width: 320px;", alt: "") if src.present?
        end
        row :title
        row("Category") { |item| item.category&.name }
        if cfg[:prompt]
          row(:prompt) { |item| simple_format(ERB::Util.html_escape(item.prompt)) }
          row :ai_tool
        end
        row :description
        row("Tags") { |item| item.tags_text }
        row :published
        row :featured
        row :display_order
        row :created_at
        row :updated_at
      end
    end
  end

  ActiveAdmin.register AppContent::Category, as: cfg[:category] do
    menu parent: cfg[:menu], label: "Categories", priority: 2
    permit_params :name, :slug, :active, :display_order
    config.filters = false
    config.sort_order = "display_order_asc"

    controller do
      define_method(:scoped_collection) { AppContent::Category.where(app_name: cfg[:app]) }
    end

    index title: "#{cfg[:menu]}: Categories" do
      selectable_column
      id_column
      column :name
      column :slug
      column(cfg[:label]) { |category| category.items.count }
      column :active
      column :display_order
      actions
    end

    form do |f|
      f.semantic_errors
      f.inputs do
        f.input :name
        f.input :slug, hint: "English letters, used by the app. Leave blank to make it from an English name."
        f.input :active, hint: "Off = this category and everything in it is hidden"
        f.input :display_order, hint: "Lower numbers show first"
      end
      f.actions
    end

    show title: :name do
      attributes_table do
        row :name
        row :slug
        row(cfg[:label]) { |category| category.items.count }
        row :active
        row :display_order
      end
    end
  end
end
