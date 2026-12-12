# Popularity for Mehndi designs and AI prompts: views, saves / copies, shares
# and likes from the apps. Guide: app/controllers/api/v1/mehndi/README.md
class AddPopularityToAppItems < ActiveRecord::Migration[8.0]
  def change
    %i[mehndi_designs prompt_ai_prompts].each do |table|
      change_table table, bulk: true do |t|
        t.integer :views_count, null: false, default: 0
        t.integer :uses_count, null: false, default: 0 # Mehndi: saves. Prompt AI: copies.
        t.integer :shares_count, null: false, default: 0
        t.integer :likes_count, null: false, default: 0
        t.float :trending_score, null: false, default: 0 # last 7 days, newest counts most
      end
      add_index table, :trending_score
    end

    # One row per action. A device counts once per item, action and day.
    create_table :content_events do |t|
      t.string :item_type, null: false # Mehndi::Design or PromptAi::Prompt
      t.bigint :item_id, null: false
      t.integer :kind, null: false     # view, use, share
      t.date :day, null: false
      t.string :device_hash, null: false
      t.integer :host_app
      t.integer :platform, null: false, default: 0
      t.string :app_version
      t.datetime :created_at, null: false
    end
    add_index :content_events, [:item_type, :item_id, :kind, :device_hash, :day], unique: true, name: "index_content_events_once_a_day"
    add_index :content_events, [:item_type, :created_at]

    # Likes can be undone, so they live apart: one row per device and item.
    create_table :content_likes do |t|
      t.string :item_type, null: false
      t.bigint :item_id, null: false
      t.string :device_hash, null: false
      t.integer :host_app
      t.datetime :created_at, null: false
    end
    add_index :content_likes, [:item_type, :item_id, :device_hash], unique: true, name: "index_content_likes_one_per_device"
    add_index :content_likes, [:item_type, :device_hash]
    add_index :content_likes, [:item_type, :created_at]
  end
end
