# Public APIs show a UUID instead of the row number, so nobody can guess other
# records or count them. The numeric id stays for internal use (Active Storage
# and admin URLs need it).
class AddPublicUuids < ActiveRecord::Migration[8.0]
  def change
    %i[mehndi_designs prompt_ai_prompts users].each do |table|
      add_column table, :uuid, :uuid, null: false, default: -> { "gen_random_uuid()" }
      add_index table, :uuid, unique: true
    end
  end
end
