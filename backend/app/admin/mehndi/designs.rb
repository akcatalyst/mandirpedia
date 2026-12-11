# Admin → Mehndi Design → Designs
ActiveAdmin.register Mehndi::Design, as: "Mehndi Design" do
  menu parent: "Mehndi Design", label: "Designs", priority: 1
  config.sort_order = "id_desc"
  extend ContentExcel::AdminPages
  includes :category, image_attachment: :blob

  permit_params :title, :category_id, :description, :image, :image_url, :tags_text,
                :published, :featured, :display_order

  scope :all, default: true
  scope :published
  scope :hidden
  scope :featured

  filter :title
  filter :category_id, as: :select, label: "Category", collection: -> { Mehndi::Category.ordered.pluck(:name, :id) }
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
    Mehndi::Design.where(id: ids).update_all(published: true, updated_at: Time.current)
    redirect_to collection_path, notice: "#{ids.size} published."
  end

  batch_action(:hide) do |ids|
    Mehndi::Design.where(id: ids).update_all(published: false, updated_at: Time.current)
    redirect_to collection_path, notice: "#{ids.size} hidden."
  end

  index title: "Mehndi Design: Designs" do
    selectable_column
    id_column
    column("Image") do |item|
      src = item.image.attached? ? "#{resource_path(item)}/image" : item.image_url
      image_tag(src, height: 60, loading: "lazy", alt: "") if src.present?
    end
    column :title
    column("Category") { |item| item.category&.name }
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
      f.input :category_id, as: :select, label: "Category", collection: Mehndi::Category.ordered.pluck(:name, :id)
      f.input :description, input_html: { rows: 3 }
      f.input :tags_text, label: "Tags", hint: "Separate with commas"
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
