# AR try-on in the Mehndi app: a transparent copy of the design that the camera
# screen lays over a hand or foot, and where on the body it goes.
# All new columns are optional, so existing designs and older app versions are unaffected.
class AddTryOnToMehndiDesigns < ActiveRecord::Migration[8.0]
  def change
    add_column :mehndi_designs, :overlay_url, :string
    add_column :mehndi_designs, :overlay_provider, :string
    add_column :mehndi_designs, :overlay_file_id, :string
    add_column :mehndi_designs, :placement, :string
    add_column :mehndi_designs, :overlay_meta, :jsonb, default: {}, null: false
  end
end
