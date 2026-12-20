# Where a promo banner tap goes: the promoted app's store page (0, as before)
# or its WhatsApp Channel (1, the link set in Admin → Apps).
class AddLinkTypeToPromoBanners < ActiveRecord::Migration[8.0]
  def change
    add_column :promo_banners, :link_type, :integer, default: 0, null: false
  end
end
