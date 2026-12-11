# Each app has its own tables, managed in the admin panel.
class CreateMehndiAndPromptAi < ActiveRecord::Migration[8.0]
  def change
    # --- Mehndi Design app ---
    create_table :mehndi_categories do |t|
      t.string  :name, null: false
      t.string  :slug, null: false, index: { unique: true }
      t.boolean :active, null: false, default: true
      t.integer :display_order, null: false, default: 0
      t.timestamps
    end

    create_table :mehndi_designs do |t|
      t.references :category, foreign_key: { to_table: :mehndi_categories, on_delete: :nullify }
      t.string  :title, null: false
      t.text    :description
      t.string  :image_url
      t.jsonb   :tags, null: false, default: []
      t.boolean :published, null: false, default: false
      t.boolean :featured, null: false, default: false
      t.integer :display_order, null: false, default: 0
      t.timestamps
    end
    add_index :mehndi_designs, [:published, :display_order]

    # --- Prompt AI app ---
    create_table :prompt_ai_categories do |t|
      t.string  :name, null: false
      t.string  :slug, null: false, index: { unique: true }
      t.boolean :active, null: false, default: true
      t.integer :display_order, null: false, default: 0
      t.timestamps
    end

    create_table :prompt_ai_prompts do |t|
      t.references :category, foreign_key: { to_table: :prompt_ai_categories, on_delete: :nullify }
      t.string  :title, null: false
      t.text    :description
      t.text    :prompt, null: false
      t.string  :ai_tool
      t.string  :image_url
      t.jsonb   :tags, null: false, default: []
      t.boolean :published, null: false, default: false
      t.boolean :featured, null: false, default: false
      t.integer :display_order, null: false, default: 0
      t.timestamps
    end
    add_index :prompt_ai_prompts, [:published, :display_order]
  end
end
