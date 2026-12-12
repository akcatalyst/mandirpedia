# Admin → Prompt AI → Prompts
ActiveAdmin.register PromptAi::Prompt, as: "AI Prompt" do
  menu parent: "Prompt AI", label: "Prompts", priority: 1
  config.sort_order = "id_desc"
  extend ContentExcel::AdminPages
  includes :category

  permit_params :title, :category_id, :description, :image, :image_url, :tags_text,
                :published, :featured, :display_order, :prompt, :ai_tool

  scope :all, default: true
  scope :published
  scope :hidden
  scope :featured

  filter :title
  filter :category_id, as: :select, label: "Category", collection: -> { PromptAi::Category.ordered.pluck(:name, :id) }
  filter :ai_tool
  filter :published
  filter :featured
  filter :created_at

  batch_action(:publish) do |ids|
    PromptAi::Prompt.where(id: ids).update_all(published: true, updated_at: Time.current)
    redirect_to collection_path, notice: "#{ids.size} published."
  end

  batch_action(:hide) do |ids|
    PromptAi::Prompt.where(id: ids).update_all(published: false, updated_at: Time.current)
    redirect_to collection_path, notice: "#{ids.size} hidden."
  end

  index title: "Prompt AI: Prompts" do
    selectable_column
    id_column
    column("Image") do |item|
      image_tag(item.thumbnail_url, height: 60, loading: "lazy", alt: "") if item.image_url.present?
    end
    column :title
    column("Category") { |item| item.category&.name }
    column :ai_tool
    column :published
    column :featured
    column :display_order
    column("Views", sortable: :views_count) { |item| number_with_delimiter(item.views_count) }
    column("Copies", sortable: :uses_count) { |item| number_with_delimiter(item.uses_count) }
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
      f.input :category_id, as: :select, label: "Category", collection: PromptAi::Category.ordered.pluck(:name, :id)
      f.input :prompt, input_html: { rows: 6 }, hint: "The text users copy"
      f.input :ai_tool, label: "AI tool", hint: "e.g. ChatGPT, Gemini, Midjourney"
      f.input :description, input_html: { rows: 3 }
      f.input :tags_text, label: "Tags", hint: "Separate with commas"
    end
    f.inputs "Image" do
      f.input :image, as: :file, hint: "JPG, PNG or WebP, up to 5 MB. #{'Leave empty to keep the current image.' if f.object.persisted?}"
      f.input :image_url, label: "Or image link", hint: "Filled in for you when you upload an image"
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
      row(:prompt) { |item| simple_format(ERB::Util.html_escape(item.prompt)) }
      row :ai_tool
      row :description
      row("Tags") { |item| item.tags_text }
      row :published
      row :featured
      row :display_order
      row :created_at
      row :updated_at
    end

    # Counts sent by the app. Guide: README.md next to the API.
    panel "Popularity" do
      table_for [
        ["Views", resource.views_count], ["Copies", resource.uses_count], ["Shares", resource.shares_count],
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
          column("Copies") { |d| daily.fetch([d, "use"], 0) }
          column("Shares") { |d| daily.fetch([d, "share"], 0) }
          column("New likes") { |d| likes.fetch(d, 0) }
        end
      end
    end
  end
end
