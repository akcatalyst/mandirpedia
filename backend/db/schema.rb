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

ActiveRecord::Schema[8.0].define(version: 2026_12_26_000001) do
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

  create_table "active_storage_attachments", force: :cascade do |t|
    t.string "name", null: false
    t.string "record_type", null: false
    t.bigint "record_id", null: false
    t.bigint "blob_id", null: false
    t.datetime "created_at", null: false
    t.index ["blob_id"], name: "index_active_storage_attachments_on_blob_id"
    t.index ["record_type", "record_id", "name", "blob_id"], name: "index_active_storage_attachments_uniqueness", unique: true
  end

  create_table "active_storage_blobs", force: :cascade do |t|
    t.string "key", null: false
    t.string "filename", null: false
    t.string "content_type"
    t.text "metadata"
    t.string "service_name", null: false
    t.bigint "byte_size", null: false
    t.string "checksum"
    t.datetime "created_at", null: false
    t.index ["key"], name: "index_active_storage_blobs_on_key", unique: true
  end

  create_table "active_storage_variant_records", force: :cascade do |t|
    t.bigint "blob_id", null: false
    t.string "variation_digest", null: false
    t.index ["blob_id", "variation_digest"], name: "index_active_storage_variant_records_uniqueness", unique: true
  end

  create_table "app_auth_settings", force: :cascade do |t|
    t.integer "app_name", null: false
    t.string "display_name", null: false
    t.string "client_key", null: false
    t.boolean "email_otp_enabled", default: false, null: false
    t.boolean "whatsapp_otp_enabled", default: false, null: false
    t.boolean "active", default: true, null: false
    t.string "logo_url"
    t.string "aisensy_campaign_name"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["app_name"], name: "index_app_auth_settings_on_app_name", unique: true
    t.index ["client_key"], name: "index_app_auth_settings_on_client_key", unique: true
  end

  create_table "app_users", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.integer "app_name", null: false
    t.integer "status", default: 0, null: false
    t.integer "sign_in_count", default: 0, null: false
    t.datetime "last_sign_in_at"
    t.integer "last_sign_in_method"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["app_name", "status"], name: "index_app_users_on_app_name_and_status"
    t.index ["user_id", "app_name"], name: "index_app_users_on_user_id_and_app_name", unique: true
    t.index ["user_id"], name: "index_app_users_on_user_id"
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
    t.string "whatsapp_channel_url"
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

  create_table "career_application_notes", force: :cascade do |t|
    t.bigint "career_application_id", null: false
    t.bigint "admin_user_id", null: false
    t.text "content", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["admin_user_id"], name: "index_career_application_notes_on_admin_user_id"
    t.index ["career_application_id"], name: "index_career_application_notes_on_career_application_id"
  end

  create_table "career_application_status_histories", force: :cascade do |t|
    t.bigint "career_application_id", null: false
    t.integer "old_status"
    t.integer "new_status", null: false
    t.bigint "changed_by_id"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["career_application_id"], name: "index_career_status_histories_on_application"
    t.index ["changed_by_id"], name: "index_career_application_status_histories_on_changed_by_id"
  end

  create_table "career_applications", force: :cascade do |t|
    t.bigint "career_job_id"
    t.string "application_reference", null: false
    t.string "submission_token", null: false
    t.string "full_name", null: false
    t.string "email", null: false
    t.string "phone", null: false
    t.string "current_location", null: false
    t.string "linkedin_url"
    t.string "github_url"
    t.string "portfolio_url"
    t.decimal "total_experience", precision: 4, scale: 1, default: "0.0", null: false
    t.decimal "relevant_experience", precision: 4, scale: 1, default: "0.0", null: false
    t.string "current_company"
    t.string "current_ctc"
    t.string "expected_ctc"
    t.string "notice_period"
    t.string "qualification", null: false
    t.text "skills", null: false
    t.text "cover_letter"
    t.text "motivation"
    t.date "available_from"
    t.datetime "consent_accepted_at", null: false
    t.integer "status", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.string "resume_url"
    t.index ["application_reference"], name: "index_career_applications_on_application_reference", unique: true
    t.index ["career_job_id", "email", "created_at"], name: "index_career_applications_for_duplicates"
    t.index ["career_job_id"], name: "index_career_applications_on_career_job_id"
    t.index ["status", "created_at"], name: "index_career_applications_on_status_and_created_at"
    t.index ["submission_token"], name: "index_career_applications_on_submission_token", unique: true
  end

  create_table "career_interviews", force: :cascade do |t|
    t.bigint "career_application_id", null: false
    t.string "interview_round", null: false
    t.integer "interview_type", default: 0, null: false
    t.datetime "scheduled_at", null: false
    t.string "time_zone", default: "Asia/Kolkata", null: false
    t.bigint "interviewer_id"
    t.string "meeting_link"
    t.string "location"
    t.integer "status", default: 0, null: false
    t.text "internal_notes"
    t.text "feedback"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["career_application_id"], name: "index_career_interviews_on_career_application_id"
    t.index ["interviewer_id"], name: "index_career_interviews_on_interviewer_id"
  end

  create_table "career_jobs", force: :cascade do |t|
    t.string "title", null: false
    t.string "slug", null: false
    t.string "department", null: false
    t.string "location", null: false
    t.integer "employment_type", default: 0, null: false
    t.integer "work_mode", default: 0, null: false
    t.decimal "experience_min", precision: 4, scale: 1, default: "0.0", null: false
    t.decimal "experience_max", precision: 4, scale: 1
    t.decimal "salary_min", precision: 12, scale: 2
    t.decimal "salary_max", precision: 12, scale: 2
    t.string "salary_currency", default: "INR", null: false
    t.boolean "show_salary", default: false, null: false
    t.integer "vacancies", default: 1, null: false
    t.text "short_description", null: false
    t.text "description", null: false
    t.text "responsibilities"
    t.text "required_qualifications"
    t.text "preferred_qualifications"
    t.text "required_skills", null: false
    t.text "benefits"
    t.integer "status", default: 0, null: false
    t.date "application_deadline"
    t.datetime "published_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["department"], name: "index_career_jobs_on_department"
    t.index ["slug"], name: "index_career_jobs_on_slug", unique: true
    t.index ["status", "application_deadline"], name: "index_career_jobs_on_status_and_application_deadline"
  end

  create_table "career_settings", force: :cascade do |t|
    t.boolean "general_applications_enabled", default: true, null: false
    t.string "future_opportunities_heading", default: "Don't see the right opportunity?", null: false
    t.text "future_opportunities_message", default: "Send us a general application and tell us where your experience could make an impact.", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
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

  create_table "content_events", force: :cascade do |t|
    t.string "item_type", null: false
    t.bigint "item_id", null: false
    t.integer "kind", null: false
    t.date "day", null: false
    t.string "device_hash", null: false
    t.integer "host_app"
    t.integer "platform", default: 0, null: false
    t.string "app_version"
    t.datetime "created_at", null: false
    t.index ["item_type", "created_at"], name: "index_content_events_on_item_type_and_created_at"
    t.index ["item_type", "item_id", "kind", "device_hash", "day"], name: "index_content_events_once_a_day", unique: true
  end

  create_table "content_likes", force: :cascade do |t|
    t.string "item_type", null: false
    t.bigint "item_id", null: false
    t.string "device_hash", null: false
    t.integer "host_app"
    t.datetime "created_at", null: false
    t.index ["item_type", "created_at"], name: "index_content_likes_on_item_type_and_created_at"
    t.index ["item_type", "device_hash"], name: "index_content_likes_on_item_type_and_device_hash"
    t.index ["item_type", "item_id", "device_hash"], name: "index_content_likes_one_per_device", unique: true
  end

  create_table "inquiries", force: :cascade do |t|
    t.string "reference_number", null: false
    t.string "full_name", null: false
    t.string "email", null: false
    t.string "phone"
    t.string "company_name"
    t.string "company_website"
    t.string "inquiry_type", null: false
    t.text "project_description", null: false
    t.string "budget_range"
    t.string "timeline"
    t.string "source"
    t.string "utm_source"
    t.string "utm_medium"
    t.string "utm_campaign"
    t.string "utm_term"
    t.string "utm_content"
    t.integer "status", default: 0, null: false
    t.bigint "assigned_to_id"
    t.datetime "next_follow_up_at"
    t.datetime "consent_accepted_at", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.string "project_brief_url"
    t.index ["assigned_to_id"], name: "index_inquiries_on_assigned_to_id"
    t.index ["email"], name: "index_inquiries_on_email"
    t.index ["inquiry_type"], name: "index_inquiries_on_inquiry_type"
    t.index ["reference_number"], name: "index_inquiries_on_reference_number", unique: true
    t.index ["status", "created_at"], name: "index_inquiries_on_status_and_created_at"
  end

  create_table "inquiry_notes", force: :cascade do |t|
    t.bigint "inquiry_id", null: false
    t.bigint "admin_user_id", null: false
    t.text "content", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["admin_user_id"], name: "index_inquiry_notes_on_admin_user_id"
    t.index ["inquiry_id"], name: "index_inquiry_notes_on_inquiry_id"
  end

  create_table "login_otps", force: :cascade do |t|
    t.integer "app_name", null: false
    t.integer "channel", null: false
    t.string "identifier", null: false
    t.string "code_digest", null: false
    t.datetime "expires_at", null: false
    t.integer "attempts", default: 0, null: false
    t.datetime "consumed_at"
    t.string "ip"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["created_at"], name: "index_login_otps_on_created_at"
    t.index ["identifier", "channel", "created_at"], name: "index_login_otps_on_identifier_and_channel_and_created_at"
    t.index ["ip", "created_at"], name: "index_login_otps_on_ip_and_created_at"
  end

  create_table "mehndi_categories", force: :cascade do |t|
    t.string "name", null: false
    t.string "slug", null: false
    t.boolean "active", default: true, null: false
    t.integer "display_order", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.string "group"
    t.string "icon_url"
    t.string "icon_file_id"
    t.string "icon_provider"
    t.integer "opens_count", default: 0, null: false
    t.float "trending_score", default: 0.0, null: false
    t.index ["slug"], name: "index_mehndi_categories_on_slug", unique: true
  end

  create_table "mehndi_designs", force: :cascade do |t|
    t.bigint "category_id"
    t.string "title", null: false
    t.text "description"
    t.string "image_url"
    t.jsonb "tags", default: [], null: false
    t.boolean "published", default: false, null: false
    t.boolean "featured", default: false, null: false
    t.integer "display_order", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.uuid "uuid", default: -> { "gen_random_uuid()" }, null: false
    t.string "image_provider"
    t.string "image_file_id"
    t.integer "views_count", default: 0, null: false
    t.integer "uses_count", default: 0, null: false
    t.integer "shares_count", default: 0, null: false
    t.integer "likes_count", default: 0, null: false
    t.float "trending_score", default: 0.0, null: false
    t.string "overlay_url"
    t.string "overlay_provider"
    t.string "overlay_file_id"
    t.string "placement"
    t.jsonb "overlay_meta", default: {}, null: false
    t.index ["category_id"], name: "index_mehndi_designs_on_category_id"
    t.index ["published", "display_order"], name: "index_mehndi_designs_on_published_and_display_order"
    t.index ["trending_score"], name: "index_mehndi_designs_on_trending_score"
    t.index ["uuid"], name: "index_mehndi_designs_on_uuid", unique: true
  end

  create_table "promo_banners", force: :cascade do |t|
    t.string "name", null: false
    t.bigint "app_id", null: false
    t.boolean "active", default: false, null: false
    t.integer "priority", default: 0, null: false
    t.datetime "starts_at"
    t.datetime "ends_at"
    t.string "placements", default: [], null: false, array: true
    t.integer "host_apps", default: [], null: false, array: true
    t.integer "platform", default: 0, null: false
    t.integer "media_type", default: 0, null: false
    t.string "media_url", null: false
    t.string "media_file_id"
    t.string "media_provider"
    t.string "poster_url"
    t.string "title_en"
    t.string "title_hi"
    t.string "body_en"
    t.string "body_hi"
    t.string "cta_en"
    t.string "cta_hi"
    t.integer "max_per_day", default: 2, null: false
    t.integer "max_total"
    t.integer "min_gap_minutes", default: 360, null: false
    t.integer "min_app_opens", default: 0, null: false
    t.integer "hide_after_close_hours", default: 72, null: false
    t.integer "hide_after_click_hours", default: 168, null: false
    t.boolean "hide_if_installed", default: true, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.integer "link_type", default: 0, null: false
    t.index ["active", "priority"], name: "index_promo_banners_on_active_and_priority"
    t.index ["app_id"], name: "index_promo_banners_on_app_id"
  end

  create_table "promo_events", force: :cascade do |t|
    t.bigint "promo_banner_id", null: false
    t.integer "kind", null: false
    t.integer "host_app"
    t.integer "platform", default: 0, null: false
    t.string "device_hash", null: false
    t.string "app_version"
    t.datetime "created_at", null: false
    t.index ["created_at"], name: "index_promo_events_on_created_at"
    t.index ["promo_banner_id", "device_hash", "created_at"], name: "idx_on_promo_banner_id_device_hash_created_at_d446b67fec"
    t.index ["promo_banner_id", "device_hash"], name: "index_promo_events_one_install_per_device", unique: true, where: "(kind = 3)"
    t.index ["promo_banner_id", "kind", "created_at"], name: "index_promo_events_on_promo_banner_id_and_kind_and_created_at"
    t.index ["promo_banner_id"], name: "index_promo_events_on_promo_banner_id"
  end

  create_table "prompt_ai_categories", force: :cascade do |t|
    t.string "name", null: false
    t.string "slug", null: false
    t.boolean "active", default: true, null: false
    t.integer "display_order", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.string "group"
    t.string "icon_url"
    t.string "icon_file_id"
    t.string "icon_provider"
    t.integer "opens_count", default: 0, null: false
    t.float "trending_score", default: 0.0, null: false
    t.index ["slug"], name: "index_prompt_ai_categories_on_slug", unique: true
  end

  create_table "prompt_ai_prompts", force: :cascade do |t|
    t.bigint "category_id"
    t.string "title", null: false
    t.text "description"
    t.text "prompt", null: false
    t.string "ai_tool"
    t.string "image_url"
    t.jsonb "tags", default: [], null: false
    t.boolean "published", default: false, null: false
    t.boolean "featured", default: false, null: false
    t.integer "display_order", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.uuid "uuid", default: -> { "gen_random_uuid()" }, null: false
    t.string "image_provider"
    t.string "image_file_id"
    t.integer "views_count", default: 0, null: false
    t.integer "uses_count", default: 0, null: false
    t.integer "shares_count", default: 0, null: false
    t.integer "likes_count", default: 0, null: false
    t.float "trending_score", default: 0.0, null: false
    t.index ["category_id"], name: "index_prompt_ai_prompts_on_category_id"
    t.index ["published", "display_order"], name: "index_prompt_ai_prompts_on_published_and_display_order"
    t.index ["trending_score"], name: "index_prompt_ai_prompts_on_trending_score"
    t.index ["uuid"], name: "index_prompt_ai_prompts_on_uuid", unique: true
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

  create_table "site_messages", force: :cascade do |t|
    t.string "site", default: "paraspur.com", null: false
    t.string "full_name", null: false
    t.string "email", null: false
    t.string "phone"
    t.string "category", null: false
    t.text "message", null: false
    t.string "page_url"
    t.string "ip_hash"
    t.string "user_agent"
    t.integer "status", default: 0, null: false
    t.datetime "emailed_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["created_at"], name: "index_site_messages_on_created_at"
    t.index ["email", "created_at"], name: "index_site_messages_on_email_and_created_at"
    t.index ["status"], name: "index_site_messages_on_status"
  end

  create_table "users", force: :cascade do |t|
    t.string "email"
    t.string "encrypted_password", default: "", null: false
    t.string "reset_password_token"
    t.datetime "reset_password_sent_at"
    t.datetime "remember_created_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.integer "role"
    t.string "jti"
    t.string "phone"
    t.string "name"
    t.integer "signup_app"
    t.uuid "uuid", default: -> { "gen_random_uuid()" }, null: false
    t.index ["email"], name: "index_users_on_email", unique: true
    t.index ["jti"], name: "index_users_on_jti"
    t.index ["phone"], name: "index_users_on_phone", unique: true
    t.index ["reset_password_token"], name: "index_users_on_reset_password_token", unique: true
    t.index ["signup_app"], name: "index_users_on_signup_app"
    t.index ["uuid"], name: "index_users_on_uuid", unique: true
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

  create_table "wallpaper_categories", force: :cascade do |t|
    t.string "name", null: false
    t.string "slug", null: false
    t.boolean "active", default: true, null: false
    t.integer "display_order", default: 0, null: false
    t.string "group"
    t.string "icon_url"
    t.string "icon_file_id"
    t.string "icon_provider"
    t.integer "opens_count", default: 0, null: false
    t.float "trending_score", default: 0.0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["slug"], name: "index_wallpaper_categories_on_slug", unique: true
  end

  create_table "wallpaper_items", force: :cascade do |t|
    t.uuid "uuid", default: -> { "gen_random_uuid()" }, null: false
    t.bigint "category_id"
    t.string "title", null: false
    t.text "description"
    t.jsonb "tags", default: [], null: false
    t.integer "host_apps", default: [], null: false, array: true
    t.integer "media_type", default: 0, null: false
    t.string "image_url"
    t.string "image_file_id"
    t.string "image_provider"
    t.string "video_url"
    t.string "video_file_id"
    t.string "video_provider"
    t.boolean "published", default: false, null: false
    t.boolean "featured", default: false, null: false
    t.integer "display_order", default: 0, null: false
    t.integer "views_count", default: 0, null: false
    t.integer "uses_count", default: 0, null: false
    t.integer "shares_count", default: 0, null: false
    t.integer "likes_count", default: 0, null: false
    t.float "trending_score", default: 0.0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["category_id"], name: "index_wallpaper_items_on_category_id"
    t.index ["published", "display_order"], name: "index_wallpaper_items_on_published_and_display_order"
    t.index ["trending_score"], name: "index_wallpaper_items_on_trending_score"
    t.index ["uuid"], name: "index_wallpaper_items_on_uuid", unique: true
  end

  add_foreign_key "active_storage_attachments", "active_storage_blobs", column: "blob_id"
  add_foreign_key "active_storage_variant_records", "active_storage_blobs", column: "blob_id"
  add_foreign_key "app_users", "users"
  add_foreign_key "career_application_notes", "career_applications"
  add_foreign_key "career_application_notes", "users", column: "admin_user_id"
  add_foreign_key "career_application_status_histories", "career_applications"
  add_foreign_key "career_application_status_histories", "users", column: "changed_by_id"
  add_foreign_key "career_applications", "career_jobs"
  add_foreign_key "career_interviews", "career_applications"
  add_foreign_key "career_interviews", "users", column: "interviewer_id"
  add_foreign_key "clicks", "apps", on_delete: :cascade
  add_foreign_key "clicks", "share_page_apps", on_delete: :nullify
  add_foreign_key "clicks", "share_pages", on_delete: :cascade
  add_foreign_key "clicks", "visits", on_delete: :nullify
  add_foreign_key "inquiries", "users", column: "assigned_to_id"
  add_foreign_key "inquiry_notes", "inquiries"
  add_foreign_key "inquiry_notes", "users", column: "admin_user_id"
  add_foreign_key "mehndi_designs", "mehndi_categories", column: "category_id", on_delete: :nullify
  add_foreign_key "promo_banners", "apps"
  add_foreign_key "promo_events", "promo_banners", on_delete: :cascade
  add_foreign_key "prompt_ai_prompts", "prompt_ai_categories", column: "category_id", on_delete: :nullify
  add_foreign_key "share_page_apps", "apps", on_delete: :cascade
  add_foreign_key "share_page_apps", "share_pages", on_delete: :cascade
  add_foreign_key "share_pages", "campaigns"
  add_foreign_key "visits", "share_pages", on_delete: :cascade
  add_foreign_key "wallpaper_items", "wallpaper_categories", column: "category_id", on_delete: :nullify
end
