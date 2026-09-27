class CareerJob < ApplicationRecord
  enum :employment_type, {
    full_time: 0, part_time: 1, internship: 2, contract: 3, freelance: 4
  }
  enum :work_mode, { on_site: 0, remote: 1, hybrid: 2 }
  enum :status, { draft: 0, published: 1, closed: 2, archived: 3 }

  has_many :career_applications, dependent: :restrict_with_error

  validates :title, :slug, :department, :location, :short_description,
            :description, :required_skills, presence: true
  validates :slug, uniqueness: true, format: { with: /\A[a-z0-9]+(?:-[a-z0-9]+)*\z/ }
  validates :vacancies, numericality: { only_integer: true, greater_than: 0 }
  validates :experience_min, numericality: { greater_than_or_equal_to: 0 }
  validates :experience_max, numericality: { greater_than_or_equal_to: 0, allow_nil: true }
  validate :experience_range_is_valid
  validate :salary_range_is_valid

  before_validation :normalize_slug
  before_save :set_published_at

  scope :publicly_available, lambda {
    published.where("application_deadline IS NULL OR application_deadline >= ?", Date.current)
  }
  scope :recent_first, -> { order(published_at: :desc, created_at: :desc) }

  def accepting_applications?
    published? && (application_deadline.blank? || application_deadline >= Date.current)
  end

  def expired?
    application_deadline.present? && application_deadline < Date.current
  end

  def skills_list
    required_skills.to_s.split(/[\n,]/).map(&:strip).reject(&:blank?)
  end

  def self.ransackable_attributes(_auth_object = nil)
    %w[application_deadline created_at department employment_type experience_max experience_min
       id location published_at slug status title updated_at work_mode]
  end

  def self.ransackable_associations(_auth_object = nil)
    %w[career_applications]
  end

  private

  def normalize_slug
    self.slug = (slug.presence || title).to_s.parameterize
  end

  def set_published_at
    self.published_at ||= Time.current if published?
  end

  def experience_range_is_valid
    return if experience_max.blank? || experience_min.blank? || experience_max >= experience_min

    errors.add(:experience_max, "must be greater than or equal to minimum experience")
  end

  def salary_range_is_valid
    return if salary_max.blank? || salary_min.blank? || salary_max >= salary_min

    errors.add(:salary_max, "must be greater than or equal to minimum salary")
  end
end
