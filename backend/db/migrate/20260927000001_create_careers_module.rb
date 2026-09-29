class CreateCareersModule < ActiveRecord::Migration[8.0]
  def change
    create_table :career_jobs do |t|
      t.string :title, null: false
      t.string :slug, null: false
      t.string :department, null: false
      t.string :location, null: false
      t.integer :employment_type, null: false, default: 0
      t.integer :work_mode, null: false, default: 0
      t.decimal :experience_min, precision: 4, scale: 1, null: false, default: 0
      t.decimal :experience_max, precision: 4, scale: 1
      t.decimal :salary_min, precision: 12, scale: 2
      t.decimal :salary_max, precision: 12, scale: 2
      t.string :salary_currency, null: false, default: "INR"
      t.boolean :show_salary, null: false, default: false
      t.integer :vacancies, null: false, default: 1
      t.text :short_description, null: false
      t.text :description, null: false
      t.text :responsibilities
      t.text :required_qualifications
      t.text :preferred_qualifications
      t.text :required_skills, null: false
      t.text :benefits
      t.integer :status, null: false, default: 0
      t.date :application_deadline
      t.datetime :published_at
      t.timestamps
    end

    add_index :career_jobs, :slug, unique: true
    add_index :career_jobs, [:status, :application_deadline]
    add_index :career_jobs, :department

    create_table :career_applications do |t|
      t.references :career_job, foreign_key: true
      t.string :application_reference, null: false
      t.string :submission_token, null: false
      t.string :full_name, null: false
      t.string :email, null: false
      t.string :phone, null: false
      t.string :current_location, null: false
      t.string :linkedin_url
      t.string :github_url
      t.string :portfolio_url
      t.decimal :total_experience, precision: 4, scale: 1, null: false, default: 0
      t.decimal :relevant_experience, precision: 4, scale: 1, null: false, default: 0
      t.string :current_company
      t.string :current_ctc
      t.string :expected_ctc
      t.string :notice_period
      t.string :qualification, null: false
      t.text :skills, null: false
      t.text :cover_letter
      t.text :motivation
      t.date :available_from
      t.datetime :consent_accepted_at, null: false
      t.integer :status, null: false, default: 0
      t.timestamps
    end

    add_index :career_applications, :application_reference, unique: true
    add_index :career_applications, :submission_token, unique: true
    add_index :career_applications, [:career_job_id, :email, :created_at],
              name: "index_career_applications_for_duplicates"
    add_index :career_applications, [:status, :created_at]

    create_table :career_application_notes do |t|
      t.references :career_application, null: false, foreign_key: true
      t.references :admin_user, null: false, foreign_key: { to_table: :users }
      t.text :content, null: false
      t.timestamps
    end

    create_table :career_application_status_histories do |t|
      t.references :career_application, null: false, foreign_key: true,
                   index: { name: "index_career_status_histories_on_application" }
      t.integer :old_status
      t.integer :new_status, null: false
      t.references :changed_by, foreign_key: { to_table: :users }
      t.timestamps
    end

    create_table :career_interviews do |t|
      t.references :career_application, null: false, foreign_key: true
      t.string :interview_round, null: false
      t.integer :interview_type, null: false, default: 0
      t.datetime :scheduled_at, null: false
      t.string :time_zone, null: false, default: "Asia/Kolkata"
      t.references :interviewer, foreign_key: { to_table: :users }
      t.string :meeting_link
      t.string :location
      t.integer :status, null: false, default: 0
      t.text :internal_notes
      t.text :feedback
      t.timestamps
    end

    create_table :active_storage_blobs do |t|
      t.string :key, null: false
      t.string :filename, null: false
      t.string :content_type
      t.text :metadata
      t.string :service_name, null: false
      t.bigint :byte_size, null: false
      t.string :checksum
      t.datetime :created_at, null: false
      t.index [:key], unique: true
    end

    create_table :active_storage_attachments do |t|
      t.string :name, null: false
      t.references :record, null: false, polymorphic: true, index: false
      t.references :blob, null: false, foreign_key: { to_table: :active_storage_blobs }
      t.datetime :created_at, null: false
      t.index [:record_type, :record_id, :name, :blob_id],
              name: :index_active_storage_attachments_uniqueness, unique: true
    end

    create_table :active_storage_variant_records do |t|
      t.belongs_to :blob, null: false, index: false, foreign_key: { to_table: :active_storage_blobs }
      t.string :variation_digest, null: false
      t.index [:blob_id, :variation_digest],
              name: :index_active_storage_variant_records_uniqueness, unique: true
    end
  end
end
