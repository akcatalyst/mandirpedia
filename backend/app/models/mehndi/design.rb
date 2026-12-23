# One Mehndi design in the Mehndi Design app.
class Mehndi::Design < ApplicationRecord
  include AppItem
  include MehndiTryOn

  belongs_to :category, class_name: "Mehndi::Category", optional: true

  def self.ransackable_attributes(auth_object = nil) = super + %w[placement overlay_url]
end
