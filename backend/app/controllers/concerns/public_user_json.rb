# The only user fields our APIs show. `id` is the UUID, never the row number.
module PublicUserJson
  private

  def public_user_json(user)
    uuid = user.uuid || user.reload.uuid # set by the database on create
    { id: uuid, email: user.email, role: user.role, created_at: user.created_at, updated_at: user.updated_at }
  end
end
