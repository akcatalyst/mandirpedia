class AddProjectBriefUrlToInquiries < ActiveRecord::Migration[8.0]
  def change
    add_column :inquiries, :project_brief_url, :string
  end
end
