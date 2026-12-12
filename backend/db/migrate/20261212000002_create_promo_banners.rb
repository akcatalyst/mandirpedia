# Banners shown inside our apps to promote our other apps, and what users did
# with them. Guide: app/controllers/api/v1/promos/README.md
class CreatePromoBanners < ActiveRecord::Migration[8.0]
  def change
    create_table :promo_banners do |t|
      t.string :name, null: false                       # admin only
      t.references :app, null: false, foreign_key: true # the app being promoted
      t.boolean :active, null: false, default: false
      t.integer :priority, null: false, default: 0
      t.datetime :starts_at
      t.datetime :ends_at

      # Where and in which apps it shows. Empty host_apps = every app.
      t.string :placements, array: true, null: false, default: []
      t.integer :host_apps, array: true, null: false, default: []
      t.integer :platform, null: false, default: 0

      # Image, GIF or video
      t.integer :media_type, null: false, default: 0
      t.string :media_url, null: false
      t.string :media_file_id
      t.string :media_provider
      t.string :poster_url

      t.string :title_en
      t.string :title_hi
      t.string :body_en
      t.string :body_hi
      t.string :cta_en
      t.string :cta_hi

      # How often one person sees it (the app applies these on the phone)
      t.integer :max_per_day, null: false, default: 2
      t.integer :max_total
      t.integer :min_gap_minutes, null: false, default: 360
      t.integer :min_app_opens, null: false, default: 0
      t.integer :hide_after_close_hours, null: false, default: 72
      t.integer :hide_after_click_hours, null: false, default: 168
      t.boolean :hide_if_installed, null: false, default: true

      t.timestamps
    end
    add_index :promo_banners, [:active, :priority]

    create_table :promo_events do |t|
      t.references :promo_banner, null: false, foreign_key: { on_delete: :cascade }
      t.integer :kind, null: false        # view, click, close, install
      t.integer :host_app                 # app it was shown in (for installs: the app that showed the banner)
      t.integer :platform, null: false, default: 0
      t.string :device_hash, null: false  # hashed random app id, never the advertising id
      t.string :app_version
      t.datetime :created_at, null: false
    end
    add_index :promo_events, [:promo_banner_id, :kind, :created_at]
    add_index :promo_events, [:promo_banner_id, :device_hash, :created_at]
    add_index :promo_events, :created_at
    add_index :promo_events, [:promo_banner_id, :device_hash], unique: true, where: "kind = 3", name: "index_promo_events_one_install_per_device"
  end
end
