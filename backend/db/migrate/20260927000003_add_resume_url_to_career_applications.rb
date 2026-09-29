class AddResumeUrlToCareerApplications < ActiveRecord::Migration[8.0]
  def change
    add_column :career_applications, :resume_url, :string
  end
end
