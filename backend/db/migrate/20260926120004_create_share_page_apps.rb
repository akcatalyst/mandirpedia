class CreateSharePageApps < ActiveRecord::Migration[8.0]
  def change
    create_table :share_page_apps do |t|
      t.references :share_page, foreign_key: { on_delete: :cascade }, null: false
      t.references :app, foreign_key: { on_delete: :cascade }, null: false
      t.integer :position, null: false, default: 0
      t.boolean :visible, null: false, default: true
      t.string :custom_title
      t.text :custom_description
      t.string :custom_cta_text

      t.timestamps
    end

    add_index :share_page_apps, [:share_page_id, :app_id], unique: true
    add_index :share_page_apps, [:share_page_id, :position]
  end
end
