# Slows down password guessing on the admin login page.
Rails.application.config.after_initialize do
  ActiveAdmin::Devise::SessionsController.class_eval do
    include RequestLimits
    limit_requests to: 10, within: 5.minutes, only: :create, name: "admin-login"
  end
end
