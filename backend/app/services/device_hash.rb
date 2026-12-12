# The apps send a random id they make once per install. We only ever store it
# hashed (with the server's secret), so tables never hold the raw id. The same
# phone gets the same hash everywhere (promo banners, likes, views).
module DeviceHash
  def self.call(device_id)
    Digest::SHA256.hexdigest("#{device_id}|#{Rails.application.secret_key_base}")[0, 32]
  end
end
