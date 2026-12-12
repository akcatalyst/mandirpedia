class User < ApplicationRecord
  include Devise::JWT::RevocationStrategies::JTIMatcher

  # Include default devise modules. Others available are:
  # :confirmable, :lockable, :timeoutable, :trackable and :omniauthable
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable,
         :jwt_authenticatable, jwt_revocation_strategy: self

  enum :role, { super_admin: 0, admin: 1, user: 2 }, default: :user
  enum :signup_app, AppSource::APPS, prefix: :signed_up_from

  PHONE_FORMAT = /\A[1-9]\d{9,14}\z/

  # Blank email/phone from admin forms → NULL, so the unique indexes allow many phone-only users.
  normalizes :email, with: ->(email) { email.strip.downcase.presence }
  normalizes :phone, with: ->(phone) { normalize_phone(phone) || phone.strip.presence }

  has_many :app_users, dependent: :destroy

  validates :phone, uniqueness: true, format: { with: PHONE_FORMAT }, allow_nil: true

  has_many :career_application_notes, foreign_key: :admin_user_id, dependent: :restrict_with_error
  has_many :career_status_changes, class_name: "CareerApplicationStatusHistory",
           foreign_key: :changed_by_id, dependent: :nullify
  has_many :career_interviews, foreign_key: :interviewer_id, dependent: :nullify
  has_many :assigned_inquiries, class_name: "Inquiry", foreign_key: :assigned_to_id,
           dependent: :nullify
  has_many :inquiry_notes, foreign_key: :admin_user_id, dependent: :restrict_with_error

  def self.ransackable_attributes(auth_object = nil)
    ["id", "email", "phone", "name", "role", "signup_app", "created_at", "updated_at"]
  end

  def self.ransackable_associations(auth_object = nil)
    ["app_users"]
  end

  # Phone in international digits only, e.g. "919876543210". A bare 10-digit
  # number is treated as Indian (+91). Returns nil if it can't be a phone number.
  def self.normalize_phone(raw)
    digits = raw.to_s.gsub(/\D/, "")
    digits = digits.delete_prefix("00")
    digits = digits.delete_prefix("0") if digits.length == 11 && digits.start_with?("0")
    digits = "91#{digits}" if digits.length == 10
    digits.match?(PHONE_FORMAT) ? digits : nil
  end

  # Login tokens carry the UUID, not the row number (anyone can decode a token).
  def jwt_subject
    uuid || reload.uuid
  end

  def self.find_for_jwt_authentication(sub)
    find_by(uuid: sub) if sub.to_s.match?(/\A\h{8}-\h{4}-\h{4}-\h{4}-\h{12}\z/)
  end

  # WhatsApp users sign in with a phone number and have no email.
  def email_required?
    phone.blank?
  end

  def display_identifier
    email.presence || (phone.present? ? "+#{phone}" : "User ##{id}")
  end

  # Used by ActiveAdmin for links and titles (it would otherwise pick the often-empty `name`).
  def display_name
    name.present? ? "#{name} (#{display_identifier})" : display_identifier
  end
end
