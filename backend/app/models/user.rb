class User < ApplicationRecord
  include Devise::JWT::RevocationStrategies::JTIMatcher

  # Include default devise modules. Others available are:
  # :confirmable, :lockable, :timeoutable, :trackable and :omniauthable
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable,
         :jwt_authenticatable, jwt_revocation_strategy: self

  enum :role, { super_admin: 0, admin: 1, user: 2 }, default: :user

  has_many :career_application_notes, foreign_key: :admin_user_id, dependent: :restrict_with_error
  has_many :career_status_changes, class_name: "CareerApplicationStatusHistory",
           foreign_key: :changed_by_id, dependent: :nullify
  has_many :career_interviews, foreign_key: :interviewer_id, dependent: :nullify
  has_many :assigned_inquiries, class_name: "Inquiry", foreign_key: :assigned_to_id,
           dependent: :nullify
  has_many :inquiry_notes, foreign_key: :admin_user_id, dependent: :restrict_with_error

  def self.ransackable_attributes(auth_object = nil)
    ["id", "email", "role", "created_at", "updated_at"]
  end
end
