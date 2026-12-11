# Uploaded images live with an outside provider (see app/services/image_storage.rb).
# image_url is what apps load. These two say where the file is, so it can be deleted.
class AddImageStorageToItems < ActiveRecord::Migration[8.0]
  def change
    %i[mehndi_designs prompt_ai_prompts].each do |table|
      add_column table, :image_provider, :string
      add_column table, :image_file_id, :string
    end
  end
end
