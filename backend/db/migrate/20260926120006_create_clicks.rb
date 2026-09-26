class CreateClicks < ActiveRecord::Migration[8.0]
  def change
    create_table :clicks do |t|
      t.references :share_page, foreign_key: { on_delete: :cascade }, null: false
      t.references :app, foreign_key: { on_delete: :cascade }, null: false
      t.references :share_page_app, foreign_key: { on_delete: :nullify }, null: true
      t.references :visit, foreign_key: { on_delete: :nullify }, null: true
      t.string :visitor_id, null: false

      t.string :destination_url
      t.string :utm_source
      t.string :utm_medium
      t.string :utm_campaign
      t.string :utm_content
      t.string :utm_term
      t.string :referral_code

      t.datetime :created_at, null: false
    end

    add_index :clicks, [:share_page_id, :app_id]
    add_index :clicks, :visitor_id
  end
end
