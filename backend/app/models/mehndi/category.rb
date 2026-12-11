# e.g. "Bridal" in the Mehndi Design app.
class Mehndi::Category < ApplicationRecord
  include AppCategory

  has_many :designs, class_name: "Mehndi::Design", dependent: :nullify
end
