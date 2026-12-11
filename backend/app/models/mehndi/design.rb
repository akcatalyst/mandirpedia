# One Mehndi design in the Mehndi Design app.
class Mehndi::Design < ApplicationRecord
  include AppItem

  belongs_to :category, class_name: "Mehndi::Category", optional: true
end
