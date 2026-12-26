# Admin → Wallpapers → Wallpapers
ActiveAdmin.register Wallpaper::Item, as: "Wallpaper" do
  menu parent: "Wallpapers", label: "Wallpapers", priority: 1
  config.sort_order = "id_desc"
  includes :category

  permit_params :title, :category_id, :description, :image, :image_url, :video, :video_url, :tags_text,
                :published, :featured, :display_order, host_app_names: []

  scope :all, default: true
  scope :published
  scope :hidden
  scope :featured
  scope("Live", &:media_live)
  # What each app shows, including wallpapers for every app.
  AppSource::APPS.each do |key, number|
    scope("In #{AppSource.label(key)}", group: :apps) { |items| items.for_app(number) }
  end

  filter :title
  filter :category_id, as: :select, label: "Category", collection: -> { Wallpaper::Category.ordered.pluck(:name, :id) }
  filter :media_type, as: :select, label: "Type", collection: -> { [["Still", 0], ["Live", 1]] }
  filter :published
  filter :featured
  filter :created_at

  batch_action(:publish) do |ids|
    Wallpaper::Item.where(id: ids).update_all(published: true, updated_at: Time.current)
    redirect_to collection_path, notice: "#{ids.size} published."
  end

  batch_action(:hide) do |ids|
    Wallpaper::Item.where(id: ids).update_all(published: false, updated_at: Time.current)
    redirect_to collection_path, notice: "#{ids.size} hidden."
  end

  index title: "Wallpapers" do
    selectable_column
    id_column
    column("Image") do |item|
      image_tag(item.thumbnail_url, height: 80, loading: "lazy", alt: "") if item.image_url.present?
    end
    column :title
    column("Type", sortable: :media_type) { |item| item.media_live? ? "Live" : "Still" }
    column("Category") { |item| item.category&.name }
    column("Shown in", &:host_apps_label)
    column :published
    column :featured
    column :display_order
    column("Views", sortable: :views_count) { |item| number_with_delimiter(item.views_count) }
    column("Uses", sortable: :uses_count) { |item| number_with_delimiter(item.uses_count) }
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
      f.input :category_id, as: :select, label: "Category", collection: Wallpaper::Category.ordered.pluck(:name, :id)
      f.input :description, input_html: { rows: 3 }
      f.input :tags_text, label: "Tags", hint: "Separate with commas"
    end
    f.inputs "Apps" do
      f.input :host_app_names, as: :check_boxes, label: "Show inside",
                               collection: AppSource::APPS.keys.map { |k| [AppSource.label(k), k.to_s] },
                               hint: "Tick none to show in every app."
    end
    f.inputs "Image" do
      f.input :image, as: :file, hint: "JPG, PNG or WebP, up to 10 MB. Tall pictures fit phones best, e.g. 1440×3200. " \
                                       "#{'Leave empty to keep the current image.' if f.object.persisted?}"
      f.input :image_url, label: "Or image link", hint: "Filled in for you when you upload"
    end
    f.inputs "Live wallpaper (optional)" do
      f.input :video, as: :file, label: "Video",
                      hint: "MP4, up to 20 MB. Adding one makes this a live wallpaper. Without an image, a still from the video is used. " \
                            "#{'Leave empty to keep the current video.' if f.object.video_url.present?}"
      f.input :video_url, label: "Or video link",
                          hint: "Filled in for you when you upload. A link needs an image too. Clear it to make this a still wallpaper."
    end
    f.inputs "Visibility" do
      f.input :published, hint: "Off = hidden from the apps"
      f.input :featured
      f.input :display_order, hint: "Lower numbers show first"
    end
    f.actions
  end

  show title: :title do
    attributes_table do
      row("Image") do |item|
        image_tag(item.image_url, style: "max-width: 240px;", alt: "") if item.image_url.present?
      end
      row("Video") do |item|
        video_tag(item.video_url, controls: true, muted: true, loop: true, preload: "none", poster: item.image_url, style: "max-width: 240px;") if item.media_live?
      end
      row :title
      row("Type") { |item| item.media_live? ? "Live" : "Still" }
      row("Shown in", &:host_apps_label)
      row("Category") { |item| item.category&.name }
      row :description
      row("Tags") { |item| item.tags_text }
      row :published
      row :featured
      row :display_order
      row :created_at
      row :updated_at
    end

    # Counts sent by the apps. Guide: WALLPAPER.md next to the API.
    columns do
      column do
        panel "Popularity (all apps)" do
          table_for [
            ["Views", resource.views_count], ["Uses (set or downloaded)", resource.uses_count], ["Shares", resource.shares_count],
            ["Likes", resource.likes_count], ["Popularity score", resource.popular_score],
            ["Trending score (last 7 days)", resource.trending_score.round(1)]
          ] do
            column("") { |row| row[0] }
            column("") { |row| row[1].is_a?(Integer) ? number_with_delimiter(row[1]) : row[1] }
          end
        end
      end
      column do
        panel "By app (all time)" do
          by_app = resource.content_events.group(:host_app, :kind).count
          likes = resource.content_likes.group(:host_app).count
          apps = (by_app.keys.map(&:first) + likes.keys).uniq.sort_by(&:to_i)
          if apps.empty?
            para "Nothing yet. Counts appear once the apps send them."
          else
            table_for apps do
              column("App") { |n| AppSource.label(AppSource::APPS.key(n)) || "Unknown" }
              column("Views") { |n| number_with_delimiter(by_app.fetch([n, "view"], 0)) }
              column("Uses") { |n| number_with_delimiter(by_app.fetch([n, "use"], 0)) }
              column("Shares") { |n| number_with_delimiter(by_app.fetch([n, "share"], 0)) }
              column("Likes") { |n| number_with_delimiter(likes.fetch(n, 0)) }
            end
          end
        end
      end
    end

    panel "Last 30 days" do
      since = 30.days.ago.to_date
      daily = resource.content_events.where(day: since..).group(:day, :kind).count
      likes = resource.content_likes.where(created_at: since.beginning_of_day..).group("DATE(created_at)").count
      days = (daily.keys.map(&:first) + likes.keys).uniq.sort.reverse
      if days.empty?
        para "Nothing yet. Counts appear once the apps send them."
      else
        table_for days do
          column("Day") { |d| d.strftime("%d %b %Y") }
          column("Views") { |d| daily.fetch([d, "view"], 0) }
          column("Uses") { |d| daily.fetch([d, "use"], 0) }
          column("Shares") { |d| daily.fetch([d, "share"], 0) }
          column("New likes") { |d| likes.fetch(d, 0) }
        end
      end
    end
  end
end
