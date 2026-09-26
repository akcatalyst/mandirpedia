class SharePageApp < ApplicationRecord
  belongs_to :share_page, inverse_of: :share_page_apps
  belongs_to :app
  has_many :clicks, dependent: :nullify

  validates :app_id, uniqueness: { scope: :share_page_id }

  scope :visible, -> { where(visible: true) }

  before_validation :assign_position, on: :create

  def display_title
    custom_title.presence || app.name
  end

  def display_description
    custom_description.presence || app.short_description
  end

  def display_cta_text
    custom_cta_text.presence || "Open App"
  end

  def self.ransackable_attributes(auth_object = nil)
    %w[id position visible created_at]
  end

  private

  def assign_position
    return if position.present? && position != 0

    max = share_page&.share_page_apps&.maximum(:position) || -1
    self.position = max + 1
  end
end
