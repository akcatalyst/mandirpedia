class Inquiry < ApplicationRecord
  INQUIRY_TYPES = [
    "Start a Project", "Web Development", "Mobile App Development", "SaaS Development",
    "Software Development", "UI/UX Design", "AI & Automation", "IT Consulting",
    "Partnership", "General Inquiry", "Other"
  ].freeze

  enum :status, {
    new_inquiry: 0, contacted: 1, qualified: 2, proposal_sent: 3,
    negotiation: 4, converted: 5, not_interested: 6, closed: 7
  }

  belongs_to :assigned_to, class_name: "User", optional: true
  has_many :inquiry_notes, dependent: :destroy
  has_one_attached :project_brief

  normalizes :email, with: ->(email) { email.to_s.strip.downcase }
  normalizes :company_website, with: ->(url) { url.to_s.strip }
  normalizes :project_brief_url, with: ->(url) { url.to_s.strip }

  validates :reference_number, :full_name, :email, :inquiry_type, :project_description,
            :consent_accepted_at, presence: true
  validates :reference_number, uniqueness: true
  validates :email, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :inquiry_type, inclusion: { in: INQUIRY_TYPES }
  validates :project_description, length: { minimum: 20, maximum: 20_000 }
  validates :company_website, format: { with: /\Ahttps?:\/\//i, allow_blank: true }
  validate :project_brief_url_is_google_drive_link
  validate :project_brief_is_allowed

  before_validation :assign_reference_number, on: :create

  def self.ransackable_attributes(_auth_object = nil)
    %w[assigned_to_id budget_range company_name created_at email full_name id inquiry_type
       phone project_brief_url project_description reference_number source status timeline updated_at]
  end

  def self.ransackable_associations(_auth_object = nil)
    %w[assigned_to inquiry_notes]
  end

  private

  def assign_reference_number
    return if reference_number.present?

    loop do
      self.reference_number = "AKC-#{Time.current.year}-#{SecureRandom.alphanumeric(6).upcase}"
      break unless self.class.exists?(reference_number: reference_number)
    end
  end

  def project_brief_is_allowed
    return unless project_brief.attached?

    allowed_types = %w[application/pdf application/msword application/vnd.openxmlformats-officedocument.wordprocessingml.document]
    allowed_extensions = %w[.pdf .doc .docx]
    if project_brief.blob.byte_size > 5.megabytes
      errors.add(:project_brief, "must be 5 MB or smaller")
    end
    unless allowed_types.include?(project_brief.blob.content_type) && allowed_extensions.include?(File.extname(project_brief.blob.filename.to_s).downcase)
      errors.add(:project_brief, "must be a PDF, DOC, or DOCX file")
    end
  end

  def project_brief_url_is_google_drive_link
    return if project_brief_url.blank?

    host = URI.parse(project_brief_url).host
    return if %w[drive.google.com docs.google.com drive.usercontent.google.com].include?(host)

    errors.add(:project_brief_url, "must be a Google Drive link")
  rescue URI::InvalidURIError
    errors.add(:project_brief_url, "must be a valid Google Drive link")
  end
end
