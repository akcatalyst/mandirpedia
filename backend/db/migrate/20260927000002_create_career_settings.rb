class CreateCareerSettings < ActiveRecord::Migration[8.0]
  def change
    create_table :career_settings do |t|
      t.boolean :general_applications_enabled, null: false, default: true
      t.string :future_opportunities_heading,
               null: false,
               default: "Don't see the right opportunity?"
      t.text :future_opportunities_message,
             null: false,
             default: "Send us a general application and tell us where your experience could make an impact."
      t.timestamps
    end
  end
end
