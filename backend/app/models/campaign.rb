class Campaign < ApplicationRecord
  has_many :share_pages, dependent: :nullify

  before_validation :generate_slug, on: :create

  validates :name, presence: true
  validates :slug, presence: true, uniqueness: true, format: { with: /\A[a-z0-9-]+\z/ }

  scope :active, -> { where(active: true) }

  def self.ransackable_attributes(auth_object = nil)
    %w[id name slug active created_at]
  end

  def self.ransackable_associations(auth_object = nil)
    %w[share_pages]
  end

  private

  def generate_slug
    return if slug.present?

    base = name.to_s.parameterize
    candidate = base
    n = 1
    while Campaign.exists?(slug: candidate)
      n += 1
      candidate = "#{base}-#{n}"
    end
    self.slug = candidate
  end
end
