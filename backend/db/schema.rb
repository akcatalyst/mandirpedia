# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.0].define(version: 2026_09_26_120006) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "active_admin_comments", force: :cascade do |t|
    t.string "namespace"
    t.text "body"
    t.string "resource_type"
    t.bigint "resource_id"
    t.string "author_type"
    t.bigint "author_id"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["author_type", "author_id"], name: "index_active_admin_comments_on_author"
    t.index ["namespace"], name: "index_active_admin_comments_on_namespace"
    t.index ["resource_type", "resource_id"], name: "index_active_admin_comments_on_resource"
  end

  create_table "apps", force: :cascade do |t|
    t.string "name", null: false
    t.string "slug", null: false
    t.string "category"
    t.text "short_description"
    t.text "full_description"
    t.string "logo_url"
    t.jsonb "images", default: [], null: false
    t.string "website_url"
    t.string "android_url"
    t.string "ios_url"
    t.string "other_url"
    t.boolean "active", default: true, null: false
    t.boolean "featured", default: false, null: false
    t.integer "display_order", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["active"], name: "index_apps_on_active"
    t.index ["display_order"], name: "index_apps_on_display_order"
    t.index ["slug"], name: "index_apps_on_slug", unique: true
  end

  create_table "campaigns", force: :cascade do |t|
    t.string "name", null: false
    t.string "slug", null: false
    t.text "description"
    t.boolean "active", default: true, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["slug"], name: "index_campaigns_on_slug", unique: true
  end

  create_table "clicks", force: :cascade do |t|
    t.bigint "share_page_id", null: false
    t.bigint "app_id", null: false
    t.bigint "share_page_app_id"
    t.bigint "visit_id"
    t.string "visitor_id", null: false
    t.string "destination_url"
    t.string "utm_source"
    t.string "utm_medium"
    t.string "utm_campaign"
    t.string "utm_content"
    t.string "utm_term"
    t.string "referral_code"
    t.datetime "created_at", null: false
    t.index ["app_id"], name: "index_clicks_on_app_id"
    t.index ["share_page_app_id"], name: "index_clicks_on_share_page_app_id"
    t.index ["share_page_id", "app_id"], name: "index_clicks_on_share_page_id_and_app_id"
    t.index ["share_page_id"], name: "index_clicks_on_share_page_id"
    t.index ["visit_id"], name: "index_clicks_on_visit_id"
    t.index ["visitor_id"], name: "index_clicks_on_visitor_id"
  end

  create_table "share_page_apps", force: :cascade do |t|
    t.bigint "share_page_id", null: false
    t.bigint "app_id", null: false
    t.integer "position", default: 0, null: false
    t.boolean "visible", default: true, null: false
    t.string "custom_title"
    t.text "custom_description"
    t.string "custom_cta_text"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["app_id"], name: "index_share_page_apps_on_app_id"
    t.index ["share_page_id", "app_id"], name: "index_share_page_apps_on_share_page_id_and_app_id", unique: true
    t.index ["share_page_id", "position"], name: "index_share_page_apps_on_share_page_id_and_position"
    t.index ["share_page_id"], name: "index_share_page_apps_on_share_page_id"
  end

  create_table "share_pages", force: :cascade do |t|
    t.string "name", null: false
    t.string "token", null: false
    t.string "title"
    t.string "subtitle"
    t.string "hero_image_url"
    t.string "logo_url"
    t.string "cta_text"
    t.jsonb "background_settings", default: {}, null: false
    t.bigint "campaign_id"
    t.string "platform"
    t.string "referral_code"
    t.string "utm_source"
    t.string "utm_medium"
    t.string "utm_campaign"
    t.string "utm_content"
    t.string "utm_term"
    t.boolean "active", default: true, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["campaign_id"], name: "index_share_pages_on_campaign_id"
    t.index ["platform"], name: "index_share_pages_on_platform"
    t.index ["referral_code"], name: "index_share_pages_on_referral_code"
    t.index ["token"], name: "index_share_pages_on_token", unique: true
  end

  create_table "users", force: :cascade do |t|
    t.string "email", default: "", null: false
    t.string "encrypted_password", default: "", null: false
    t.string "reset_password_token"
    t.datetime "reset_password_sent_at"
    t.datetime "remember_created_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.integer "role"
    t.string "jti"
    t.index ["email"], name: "index_users_on_email", unique: true
    t.index ["jti"], name: "index_users_on_jti"
    t.index ["reset_password_token"], name: "index_users_on_reset_password_token", unique: true
  end

  create_table "visits", force: :cascade do |t|
    t.bigint "share_page_id", null: false
    t.string "visitor_id", null: false
    t.string "referrer"
    t.string "user_agent"
    t.string "device_type"
    t.string "browser"
    t.string "os"
    t.string "country"
    t.string "utm_source"
    t.string "utm_medium"
    t.string "utm_campaign"
    t.string "utm_content"
    t.string "utm_term"
    t.string "referral_code"
    t.string "ip_hash"
    t.boolean "is_bot", default: false, null: false
    t.datetime "created_at", null: false
    t.index ["share_page_id", "created_at"], name: "index_visits_on_share_page_id_and_created_at"
    t.index ["share_page_id"], name: "index_visits_on_share_page_id"
    t.index ["visitor_id"], name: "index_visits_on_visitor_id"
  end

  add_foreign_key "clicks", "apps", on_delete: :cascade
  add_foreign_key "clicks", "share_page_apps", on_delete: :nullify
  add_foreign_key "clicks", "share_pages", on_delete: :cascade
  add_foreign_key "clicks", "visits", on_delete: :nullify
  add_foreign_key "share_page_apps", "apps", on_delete: :cascade
  add_foreign_key "share_page_apps", "share_pages", on_delete: :cascade
  add_foreign_key "share_pages", "campaigns"
  add_foreign_key "visits", "share_pages", on_delete: :cascade
end
