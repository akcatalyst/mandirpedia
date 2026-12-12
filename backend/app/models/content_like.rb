# A device liked (favourited) a Mehndi design or an AI prompt. One per device
# and item; deleted again on unlike. likes_count on the item follows it.
class ContentLike < ApplicationRecord
  belongs_to :item, polymorphic: true

  # true if this device hadn't liked it yet.
  def self.like(item, device_hash, host_app: nil)
    row = { item_type: item.class.name, item_id: item.id, device_hash: device_hash, host_app: host_app, created_at: Time.current }
    added = insert_all([row], unique_by: :index_content_likes_one_per_device, returning: %w[id]).rows.any?
    item.class.update_counters(item.id, likes_count: 1, touch: false) if added
    added
  end

  # true if this device had liked it.
  def self.unlike(item, device_hash)
    removed = where(item: item, device_hash: device_hash).delete_all.positive?
    item.class.where(id: item.id).where("likes_count > 0").update_all("likes_count = likes_count - 1") if removed
    removed
  end
end
