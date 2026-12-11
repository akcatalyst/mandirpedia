# e.g. "Bridal" in Mehndi Design, "Portrait" in Prompt AI.
class AppContent::Category < ApplicationRecord
  self.table_name = "app_content_categories"

  enum :app_name, AppSource::APPS, validate: true

  has_many :items, class_name: "AppContent::Item", dependent: :nullify

  before_validation { self.slug = (slug.presence || name).to_s.parameterize }

  validates :name, presence: true
  validates :slug, presence: true, uniqueness: { scope: :app_name }

  scope :active, -> { where(active: true) }
  scope :ordered, -> { order(:display_order, :name) }

  def self.ransackable_attributes(auth_object = nil)
    %w[id name slug active display_order created_at]
  end

  def self.ransackable_associations(auth_object = nil) = []
end
