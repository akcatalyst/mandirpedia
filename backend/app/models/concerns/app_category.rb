# Shared by each app's categories. Every app keeps its own table.
module AppCategory
  extend ActiveSupport::Concern

  included do
    # Hindi names have no English letters for a slug, so they get a short code.
    before_validation do
      self.slug = (slug.presence || name).to_s.parameterize.presence || ("category-#{SecureRandom.hex(3)}" if name.present?)
    end

    validates :name, presence: true
    validates :slug, presence: true, uniqueness: true

    scope :active, -> { where(active: true) }
    scope :ordered, -> { order(:display_order, :name) }
  end

  class_methods do
    def ransackable_attributes(auth_object = nil) = %w[id name slug active display_order created_at]

    def ransackable_associations(auth_object = nil) = []
  end
end
