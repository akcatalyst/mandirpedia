# Messages sent from the contact forms of our static websites (paraspur.com).
class CreateSiteMessages < ActiveRecord::Migration[8.0]
  def change
    create_table :site_messages do |t|
      t.string :site, null: false, default: "paraspur.com"
      t.string :full_name, null: false
      t.string :email, null: false
      t.string :phone
      t.string :category, null: false
      t.text :message, null: false
      t.string :page_url
      t.string :ip_hash
      t.string :user_agent
      t.integer :status, null: false, default: 0
      t.datetime :emailed_at
      t.timestamps
    end
    add_index :site_messages, :created_at
    add_index :site_messages, :status
    add_index :site_messages, [:email, :created_at]
  end
end
