class CreateInquiries < ActiveRecord::Migration[8.0]
  def change
    create_table :inquiries do |t|
      t.string :reference_number, null: false
      t.string :full_name, null: false
      t.string :email, null: false
      t.string :phone
      t.string :company_name
      t.string :company_website
      t.string :inquiry_type, null: false
      t.text :project_description, null: false
      t.string :budget_range
      t.string :timeline
      t.string :source
      t.string :utm_source
      t.string :utm_medium
      t.string :utm_campaign
      t.string :utm_term
      t.string :utm_content
      t.integer :status, null: false, default: 0
      t.references :assigned_to, foreign_key: { to_table: :users }
      t.datetime :next_follow_up_at
      t.datetime :consent_accepted_at, null: false
      t.timestamps
    end

    add_index :inquiries, :reference_number, unique: true
    add_index :inquiries, [:status, :created_at]
    add_index :inquiries, :email
    add_index :inquiries, :inquiry_type

    create_table :inquiry_notes do |t|
      t.references :inquiry, null: false, foreign_key: true
      t.references :admin_user, null: false, foreign_key: { to_table: :users }
      t.text :content, null: false
      t.timestamps
    end
  end
end
