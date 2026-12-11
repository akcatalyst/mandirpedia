# The logged-in user. All need Authorization: Bearer <token>.
#
#   GET    /api/v1/app_shared_login/me      → profile
#   PATCH  /api/v1/app_shared_login/me      { name }
#   DELETE /api/v1/app_shared_login/me      → delete account in this app
#   DELETE /api/v1/app_shared_login/logout  → log out of ALL apps and devices
class Api::V1::AppSharedLogin::AccountsController < Api::V1::AppSharedLogin::BaseController
  before_action :require_login!

  def show
    render json: { user: user_json(login_user) }
  end

  def update
    name = params[:name]
    unless name.is_a?(String) && name.strip.length.between?(1, 100)
      return render_error("invalid_name", "Name must be 1 to 100 characters.", :unprocessable_entity)
    end

    login_user.update!(name: name.strip)
    render json: { user: user_json(login_user) }
  end

  # Removes the user from the calling app. The account itself goes once no app
  # uses it any more; admin accounts are never deleted here.
  def destroy
    user = login_user
    deleted = false

    User.transaction do
      user.lock!
      current_membership.destroy!
      if user.user? && user.app_users.reload.empty?
        LoginOtp.where(identifier: [user.email, user.phone].compact).delete_all
        user.destroy!
        deleted = true
      end
    end

    render json: { status: "deleted", account_fully_deleted: deleted }
  end

  # The token belongs to the user, not to one app, so this ends every session.
  def logout
    User.revoke_jwt(nil, login_user)
    render json: { status: "logged_out" }
  end
end
