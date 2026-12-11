# Content our apps show (Mehndi designs, AI prompts), managed in the admin panel.
# `app_name` holds the AppSource enum integer.
class CreateAppContent < ActiveRecord::Migration[8.0]
  def change
    create_table :app_content_categories do |t|
      t.integer :app_name, null: false
      t.string  :name, null: false
      t.string  :slug, null: false
      t.boolean :active, null: false, default: true
      t.integer :display_order, null: false, default: 0
      t.timestamps
    end
    add_index :app_content_categories, [:app_name, :slug], unique: true

    create_table :app_content_items do |t|
      t.integer :app_name, null: false
      t.references :category, foreign_key: { to_table: :app_content_categories, on_delete: :nullify }
      t.string  :title, null: false
      t.text    :description
      t.text    :prompt
      t.string  :ai_tool
      t.string  :image_url
      t.jsonb   :tags, null: false, default: []
      t.boolean :published, null: false, default: false
      t.boolean :featured, null: false, default: false
      t.integer :display_order, null: false, default: 0
      t.timestamps
    end
    add_index :app_content_items, [:app_name, :published, :display_order]
  end
end
