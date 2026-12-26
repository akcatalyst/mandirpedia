# Wallpapers (still and live) shared by several apps.
# Guide: app/controllers/api/v1/wallpapers/WALLPAPER.md
class CreateWallpapers < ActiveRecord::Migration[8.0]
  def change
    create_table :wallpaper_categories do |t|
      t.string :name, null: false
      t.string :slug, null: false
      t.boolean :active, null: false, default: true
      t.integer :display_order, null: false, default: 0
      t.string :group
      t.string :icon_url
      t.string :icon_file_id
      t.string :icon_provider
      t.integer :opens_count, null: false, default: 0
      t.float :trending_score, null: false, default: 0
      t.timestamps
    end
    add_index :wallpaper_categories, :slug, unique: true

    create_table :wallpaper_items do |t|
      t.uuid :uuid, null: false, default: -> { "gen_random_uuid()" }
      t.references :category, foreign_key: { to_table: :wallpaper_categories, on_delete: :nullify }
      t.string :title, null: false
      t.text :description
      t.jsonb :tags, null: false, default: []
      # Which apps show it: AppSource numbers. Empty = every app.
      t.integer :host_apps, array: true, null: false, default: []
      t.integer :media_type, null: false, default: 0 # image, live
      # The wallpaper, or a live wallpaper's still picture.
      t.string :image_url
      t.string :image_file_id
      t.string :image_provider
      # Live wallpapers only: the MP4.
      t.string :video_url
      t.string :video_file_id
      t.string :video_provider
      t.boolean :published, null: false, default: false
      t.boolean :featured, null: false, default: false
      t.integer :display_order, null: false, default: 0
      t.integer :views_count, null: false, default: 0
      t.integer :uses_count, null: false, default: 0 # set as wallpaper or downloaded
      t.integer :shares_count, null: false, default: 0
      t.integer :likes_count, null: false, default: 0
      t.float :trending_score, null: false, default: 0
      t.timestamps
    end
    add_index :wallpaper_items, :uuid, unique: true
    add_index :wallpaper_items, [:published, :display_order]
    add_index :wallpaper_items, :trending_score
  end
end
