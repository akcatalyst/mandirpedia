class User < ApplicationRecord
  include Devise::JWT::RevocationStrategies::JTIMatcher

  # Include default devise modules. Others available are:
  # :confirmable, :lockable, :timeoutable, :trackable and :omniauthable
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable,
         :jwt_authenticatable, jwt_revocation_strategy: self

  enum :role, { super_admin: 0, admin: 1, user: 2 }, default: :user

  def self.ransackable_attributes(auth_object = nil)
    ["id", "email", "role", "created_at", "updated_at"]
  end
end
