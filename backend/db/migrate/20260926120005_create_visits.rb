class CreateVisits < ActiveRecord::Migration[8.0]
  def change
    create_table :visits do |t|
      t.references :share_page, foreign_key: { on_delete: :cascade }, null: false
      t.string :visitor_id, null: false

      t.string :referrer
      t.string :user_agent
      t.string :device_type
      t.string :browser
      t.string :os
      t.string :country # nullable; geo-IP lookup deferred

      t.string :utm_source
      t.string :utm_medium
      t.string :utm_campaign
      t.string :utm_content
      t.string :utm_term
      t.string :referral_code

      t.string :ip_hash # hashed, never raw IP
      t.boolean :is_bot, null: false, default: false

      t.datetime :created_at, null: false
    end

    add_index :visits, [:share_page_id, :created_at]
    add_index :visits, :visitor_id
  end
end
