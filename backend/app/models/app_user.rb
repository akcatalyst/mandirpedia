# One user's membership in one app: lets admins see who uses which app and
# block a user in a single app without touching the others.
class AppUser < ApplicationRecord
  belongs_to :user

  enum :app_name, AppSource::APPS, validate: true
  enum :status, { active: 0, blocked: 1 }
  enum :last_sign_in_method, AppSource::LOGIN_METHODS, prefix: :last_sign_in_by

  validates :app_name, uniqueness: { scope: :user_id }

  def self.ransackable_attributes(auth_object = nil)
    %w[id user_id app_name status sign_in_count last_sign_in_at last_sign_in_method created_at]
  end

  def self.ransackable_associations(auth_object = nil)
    %w[user]
  end

  def record_sign_in!(method)
    update!(
      sign_in_count: sign_in_count + 1,
      last_sign_in_at: Time.current,
      last_sign_in_method: method
    )
  end
end
