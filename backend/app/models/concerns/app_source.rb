# Which of our apps a user, login or setting belongs to.
#
# To add a new app: add it here with the next unused number (never renumber
# or reuse a number), then create its row in Admin → App Login Settings.
module AppSource
  APPS = {
    hanuman_chalisa: 0,
    mandirpedia: 1,
    prompt_ai: 2,
    mehndi_design: 3,
    indian_space_hub: 4
  }.freeze

  # How a user proved who they are.
  LOGIN_METHODS = {
    email: 0,
    whatsapp: 1
  }.freeze

  def self.label(app_name)
    app_name.to_s.humanize.titleize if app_name.present?
  end

  # Integer values: Ransack filters cast by column type, so enum names would turn into 0.
  def self.options_for_select
    APPS.map { |key, value| [label(key), value] }
  end

  def self.method_options_for_select
    LOGIN_METHODS.map { |key, value| [key.to_s.titleize, value] }
  end
end
