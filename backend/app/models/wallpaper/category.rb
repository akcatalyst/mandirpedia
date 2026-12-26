# e.g. "Shiva" or "Galaxy". Shared by all the apps that show wallpapers.
class Wallpaper::Category < ApplicationRecord
  include AppCategory

  has_many :items, class_name: "Wallpaper::Item", dependent: :nullify
end
