class CreateSharePages < ActiveRecord::Migration[8.0]
  def change
    create_table :share_pages do |t|
      t.string :name, null: false # internal name
      t.string :token, null: false # public URL slug, e.g. /p/:token
      t.string :title
      t.string :subtitle
      t.string :hero_image_url
      t.string :logo_url
      t.string :cta_text
      t.jsonb :background_settings, null: false, default: {}

      t.references :campaign, foreign_key: true, null: true
      t.string :platform
      t.string :referral_code

      t.string :utm_source
      t.string :utm_medium
      t.string :utm_campaign
      t.string :utm_content
      t.string :utm_term

      t.boolean :active, null: false, default: true

      t.timestamps
    end

    add_index :share_pages, :token, unique: true
    add_index :share_pages, :platform
    add_index :share_pages, :referral_code
  end
end
