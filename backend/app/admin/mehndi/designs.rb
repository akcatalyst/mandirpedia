# Admin → Mehndi Design → Designs
ActiveAdmin.register Mehndi::Design, as: "Mehndi Design" do
  menu parent: "Mehndi Design", label: "Designs", priority: 1
  config.sort_order = "id_desc"
  extend ContentExcel::AdminPages
  includes :category

  permit_params :title, :category_id, :description, :image, :image_url, :tags_text,
                :published, :featured, :display_order,
                :overlay, :overlay_url, :placement, :remove_overlay,
                :overlay_scale, :overlay_offset_x, :overlay_offset_y, :overlay_rotation

  # The try-on image is shown on a checkerboard so a white background stands out.
  checkerboard = "background: repeating-conic-gradient(#ddd 0% 25%, #fff 0% 50%) 50% / 16px 16px;"


  scope :all, default: true
  scope :published
  scope :hidden
  scope :featured
  scope("Try-on ready", &:try_on_ready)

  filter :title
  filter :category_id, as: :select, label: "Category", collection: -> { Mehndi::Category.ordered.pluck(:name, :id) }
  filter :published
  filter :featured
  filter :placement, as: :select, collection: -> { Mehndi::Design.placement_options }
  filter :created_at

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
      image_tag(item.thumbnail_url, height: 60, loading: "lazy", alt: "") if item.image_url.present?
    end
    column :title
    column("Category") { |item| item.category&.name }
    column("Try-on") do |item|
      if item.try_on_ready?
        image_tag(item.overlay_url, height: 60, loading: "lazy", alt: "", style: checkerboard, title: Mehndi::Design::PLACEMENTS[item.placement])
      end
    end
    column :published
    column :featured
    column :display_order
    column("Views", sortable: :views_count) { |item| number_with_delimiter(item.views_count) }
    column("Saves", sortable: :uses_count) { |item| number_with_delimiter(item.uses_count) }
    column("Shares", sortable: :shares_count) { |item| number_with_delimiter(item.shares_count) }
    column("Likes", sortable: :likes_count) { |item| number_with_delimiter(item.likes_count) }
    column("Trending", sortable: :trending_score) { |item| item.trending_score.round(1) }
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
      f.input :image_url, label: "Or image link", hint: "Filled in for you when you upload an image"
    end
    f.inputs "AR try-on (optional)" do
      if f.object.overlay_url.present?
        li do
          image_tag(f.object.overlay_url, style: "max-width: 240px; #{checkerboard}", alt: "Current try-on image")
        end
      end
      f.input :overlay, as: :file, label: "Try-on image",
                        hint: "Only the design, on a transparent background: PNG or WebP, up to 5 MB. " \
                              "Shown over the user's hand or foot in the camera. #{'Leave empty to keep the current one.' if f.object.persisted?}"
      f.input :overlay_url, label: "Or try-on image link", hint: "Filled in for you when you upload one"
      f.input :placement, as: :select, collection: Mehndi::Design.placement_options, include_blank: "Choose where it goes",
                          hint: "Needed for try-on. Foot placements use foot tracking, the rest use hand tracking."
      f.input :overlay_scale, label: "Size", hint: "Optional. 1 = fits the hand or foot. 0.2 to 3"
      f.input :overlay_offset_x, label: "Move right", hint: "Optional. -1 to 1, a share of the hand width (0.1 = a little right)"
      f.input :overlay_offset_y, label: "Move down", hint: "Optional. -1 to 1, a share of the hand length (0.1 = a little lower)"
      f.input :overlay_rotation, label: "Turn", hint: "Optional. Degrees, -180 to 180"
      f.input :remove_overlay, as: :boolean, label: "Remove the try-on image" if f.object.overlay_url.present?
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
        image_tag(item.image_url, style: "max-width: 320px;", alt: "") if item.image_url.present?
      end
      row :title
      row("Category") { |item| item.category&.name }
      row :description
      row("Tags") { |item| item.tags_text }
      row("Try-on image") do |item|
        image_tag(item.overlay_url, style: "max-width: 320px; #{checkerboard}", alt: "") if item.overlay_url.present?
      end
      row("Placement") { |item| Mehndi::Design::PLACEMENTS[item.placement] }
      row("Try-on fine-tuning") { |item| item.overlay_meta.presence&.map { |k, v| "#{k}: #{v}" }&.join(", ") }
      row :published
      row :featured
      row :display_order
      row :created_at
      row :updated_at
    end

    # Counts sent by the app. Guide: README.md next to the API.
    panel "Popularity" do
      table_for [
        ["Views", resource.views_count], ["Saves", resource.uses_count], ["Shares", resource.shares_count],
        ["Likes", resource.likes_count], ["Popularity score", resource.popular_score],
        ["Trending score (last 7 days)", resource.trending_score.round(1)]
      ] do
        column("") { |row| row[0] }
        column("") { |row| row[1].is_a?(Integer) ? number_with_delimiter(row[1]) : row[1] }
      end
    end

    panel "Last 30 days" do
      since = 30.days.ago.to_date
      daily = resource.content_events.where(day: since..).group(:day, :kind).count
      likes = resource.content_likes.where(created_at: since.beginning_of_day..).group("DATE(created_at)").count
      days = (daily.keys.map(&:first) + likes.keys).uniq.sort.reverse
      if days.empty?
        para "Nothing yet. Counts appear once the app sends them."
      else
        table_for days do
          column("Day") { |d| d.strftime("%d %b %Y") }
          column("Views") { |d| daily.fetch([d, "view"], 0) }
          column("Saves") { |d| daily.fetch([d, "use"], 0) }
          column("Shares") { |d| daily.fetch([d, "share"], 0) }
          column("New likes") { |d| likes.fetch(d, 0) }
        end
      end
    end
  end
end
