class CreateApps < ActiveRecord::Migration[8.0]
  def change
    create_table :apps do |t|
      t.string :name, null: false
      t.string :slug, null: false
      t.string :category
      t.text :short_description
      t.text :full_description
      t.string :logo_url
      t.jsonb :images, null: false, default: []
      t.string :website_url
      t.string :android_url
      t.string :ios_url
      t.string :other_url
      t.boolean :active, null: false, default: true
      t.boolean :featured, null: false, default: false
      t.integer :display_order, null: false, default: 0

      t.timestamps
    end

    add_index :apps, :slug, unique: true
    add_index :apps, :active
    add_index :apps, :display_order
  end
end
