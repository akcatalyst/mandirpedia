# Someone viewed, saved / copied, or shared a Mehndi design or an AI prompt,
# or opened a category. Written by the apps through the events APIs. A device
# counts once per item, action and day, so scrolling back and forth doesn't
# add up. Guide: docs/apps/POPULARITY_API.md
class ContentEvent < ApplicationRecord
  belongs_to :item, polymorphic: true

  # "use" is a save / download in Mehndi and a copy in Prompt AI.
  # "open" is a category being opened (item is then a category).
  enum :kind, { view: 0, use: 1, share: 2, open: 3 }
  enum :platform, { unknown: 0, android: 1, ios: 2, web: 3 }, prefix: true

  COUNTER = { "view" => :views_count, "use" => :uses_count, "share" => :shares_count, "open" => :opens_count }.freeze

  # Stores new events and adds them to the counters of their items or
  # categories. Events already counted today for that device are skipped.
  # Returns how many were new.
  def self.record(rows)
    return 0 if rows.empty?

    inserted = insert_all(rows, unique_by: :index_content_events_once_a_day, returning: %w[item_type item_id kind])
    inserted.rows.tally.each do |(item_type, item_id, kind), n|
      item_type.constantize.update_counters(item_id, COUNTER.fetch(kinds.key(kind)) => n)
    end
    inserted.rows.size
  end

  def self.ransackable_attributes(auth_object = nil) = %w[id item_type item_id kind day host_app platform created_at]
  def self.ransackable_associations(auth_object = nil) = []
end
