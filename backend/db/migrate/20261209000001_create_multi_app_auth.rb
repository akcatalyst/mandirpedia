# Shared login for all of our apps (Hanuman Chalisa, Mandirpedia, Prompt AI,
# Mehndi Design): one user account, OTP login by email or WhatsApp, and a
# per-app record of who uses which app.
#
# `app_name` columns hold the AppSource enum integer (see app/models/concerns/app_source.rb).
class CreateMultiAppAuth < ActiveRecord::Migration[8.0]
  # Local copy so the migration does not depend on the live model.
  class MigrationAppAuthSetting < ActiveRecord::Base
    self.table_name = "app_auth_settings"
  end

  SEED_APPS = {
    0 => "Hanuman Chalisa",
    1 => "Mandirpedia",
    2 => "Prompt AI",
    3 => "Mehndi Design"
  }.freeze

  def up
    # --- Login settings per app (toggled from the admin panel) ---
    create_table :app_auth_settings do |t|
      t.integer :app_name, null: false
      t.string  :display_name, null: false
      t.string  :client_key, null: false
      t.boolean :email_otp_enabled, null: false, default: false
      t.boolean :whatsapp_otp_enabled, null: false, default: false
      t.boolean :active, null: false, default: true
      t.string  :logo_url
      t.string  :aisensy_campaign_name
      t.timestamps
    end
    add_index :app_auth_settings, :app_name, unique: true
    add_index :app_auth_settings, :client_key, unique: true

    # --- Users: allow phone-only (WhatsApp) accounts ---
    add_column :users, :phone, :string
    add_column :users, :name, :string
    add_column :users, :signup_app, :integer
    add_index :users, :phone, unique: true
    add_index :users, :signup_app

    change_column_default :users, :email, from: "", to: nil
    change_column_null :users, :email, true
    execute "UPDATE users SET email = NULL WHERE email = ''"

    # --- Which user uses which app ---
    create_table :app_users do |t|
      t.references :user, null: false, foreign_key: true
      t.integer  :app_name, null: false
      t.integer  :status, null: false, default: 0
      t.integer  :sign_in_count, null: false, default: 0
      t.datetime :last_sign_in_at
      t.integer  :last_sign_in_method
      t.timestamps
    end
    add_index :app_users, [:user_id, :app_name], unique: true
    add_index :app_users, [:app_name, :status]

    # --- One-time codes (stored hashed, never in plain text) ---
    create_table :login_otps do |t|
      t.integer  :app_name, null: false
      t.integer  :channel, null: false
      t.string   :identifier, null: false
      t.string   :code_digest, null: false
      t.datetime :expires_at, null: false
      t.integer  :attempts, null: false, default: 0
      t.datetime :consumed_at
      t.string   :ip
      t.timestamps
    end
    add_index :login_otps, [:identifier, :channel, :created_at]
    add_index :login_otps, [:ip, :created_at]
    add_index :login_otps, :created_at

    # Seed one settings row per app. Email OTP on, WhatsApp off until AiSensy is set up.
    MigrationAppAuthSetting.reset_column_information
    SEED_APPS.each do |value, display_name|
      MigrationAppAuthSetting.create!(
        app_name: value,
        display_name: display_name,
        client_key: SecureRandom.hex(16),
        email_otp_enabled: true,
        whatsapp_otp_enabled: false
      )
    end
  end

  def down
    drop_table :login_otps
    drop_table :app_users

    execute "UPDATE users SET email = '' WHERE email IS NULL"
    change_column_null :users, :email, false
    change_column_default :users, :email, from: nil, to: ""
    remove_index :users, :signup_app
    remove_index :users, :phone
    remove_column :users, :signup_app
    remove_column :users, :name
    remove_column :users, :phone

    drop_table :app_auth_settings
  end
end
