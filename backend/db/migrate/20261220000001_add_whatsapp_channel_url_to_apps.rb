# A WhatsApp Channel people can join from the app's card on Share Pages.
class AddWhatsappChannelUrlToApps < ActiveRecord::Migration[8.0]
  def change
    add_column :apps, :whatsapp_channel_url, :string
  end
end
