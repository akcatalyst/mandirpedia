# Be sure to restart your server when you modify this file.

# Read more: https://github.com/cyu/rack-cors

Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins "http://localhost:3001"

    resource "*",
      headers: :any,
      expose: ["Authorization"],
      methods: [:get, :post, :put, :patch, :delete, :options, :head]
  end

  # Websites that show Mehndi designs and AI prompts (e.g. paraspur.com/mehndi/design/).
  # Read-only and only these public APIs. Mobile apps don't need CORS.
  content_sites = %w[https://paraspur.com https://www.paraspur.com]
  content_sites += %w[http://localhost:5173 http://localhost:4173] if Rails.env.development?
  allow do
    origins(*content_sites)
    resource "/api/v1/mehndi/*", headers: :any, methods: [:get, :head, :options]
    resource "/api/v1/prompt_ai/*", headers: :any, methods: [:get, :head, :options]
    # Contact form (POST only, rate limited in SiteMessagesController)
    resource "/api/v1/site_messages", headers: %w[Content-Type Accept], methods: [:post, :options]
  end
end
