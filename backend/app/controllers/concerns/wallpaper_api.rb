# Shared by the Wallpapers controllers. Unlike Mehndi and Prompt AI, reading
# needs X-App-Key too: it decides which wallpapers the app gets.
module WallpaperApi
  extend ActiveSupport::Concern

  # Here, not inside `included`: the methods below must win over theirs.
  include AppContentApi
  include AppContentStats

  included do
    # Replaces AppContentStats' "writes only" check.
    before_action :require_app!
  end

  private

  def item_class = ::Wallpaper::Item

  # Set as wallpaper, or downloaded.
  def use_name = "use"

  # Every list, count, event and like goes through these two, so an app only
  # ever reaches its own wallpapers and the categories they are in.
  def visible_items = super.for_app(host_app_value)

  def visible_categories = super.where(id: visible_items.select(:category_id))
end
