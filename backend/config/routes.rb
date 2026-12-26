Rails.application.routes.draw do
  devise_for :users, ActiveAdmin::Devise.config
  ActiveAdmin.routes(self)

  namespace :api, defaults: { format: :json } do
    namespace :v1 do
      devise_for :users,
                 controllers: {
                   sessions: 'api/v1/sessions',
                   registrations: 'api/v1/registrations'
                 },
                 path: '',
                 path_names: {
                   sign_in: 'login',
                   sign_out: 'logout',
                   registration: 'signup'
                 }

      # Mehndi Design app. Guide: app/controllers/api/v1/mehndi/README.md
      namespace :mehndi do
        resources :categories, only: [:index] do
          member { post :events, action: :category_event }
        end
        resources :designs, only: [:index, :show] do
          member do
            post :like
            delete :like, action: :unlike
            post :events, action: :item_event
          end
        end
        post "events", to: "designs#events"
      end

      # Prompt AI app. Guide: app/controllers/api/v1/prompt_ai/README.md
      namespace :prompt_ai do
        resources :categories, only: [:index] do
          member { post :events, action: :category_event }
        end
        resources :prompts, only: [:index, :show] do
          member do
            post :like
            delete :like, action: :unlike
            post :events, action: :item_event
          end
        end
        post "events", to: "prompts#events"
      end

      # Wallpapers for several apps. Guide: app/controllers/api/v1/wallpapers/WALLPAPER.md
      namespace :wallpapers do
        resources :categories, only: [:index] do
          member { post :events, action: :category_event }
        end
        resources :items, only: [:index, :show] do
          member do
            post :like
            delete :like, action: :unlike
            post :events, action: :item_event
          end
        end
        post "events", to: "items#events"
      end

      # Login shared by all our apps. Guide: app/controllers/api/v1/app_shared_login/README.md
      namespace :app_shared_login do
        get    'options',     to: 'options#show'
        post   'otp/request', to: 'otp#request_code'
        post   'otp/verify',  to: 'otp#verify'
        get    'me',          to: 'accounts#show'
        patch  'me',          to: 'accounts#update'
        delete 'me',          to: 'accounts#destroy'
        delete 'logout',      to: 'accounts#logout'
      end

      # Panchang API proxy — GET /api/v1/panchang?city=Mumbai
      get 'panchang', to: 'panchang#index'
      # City list  — GET /api/v1/cities (cached 24h)
      get 'cities',   to: 'panchang#cities'

      # Public Share Page tracking + rendering endpoints
      get  'share_pages/:token',                    to: 'share_pages#show'
      post 'share_pages/:token/visits',              to: 'visits#create'
      get  'share_pages/:token/apps/:app_slug/click',  to: 'clicks#redirect'

      namespace :careers do
        resources :jobs, only: [:index], param: :slug do
          get :show, on: :member
        end
        resources :applications, only: [:create]
      end

      resources :inquiries, only: [:create]
      resources :site_messages, only: [:create]

      # Promo banners: our apps promoting each other. Guide: app/controllers/api/v1/promos/README.md
      resources :promos, only: [:index] do
        collection do
          post :events
          post :installs
        end
        get :go, on: :member
      end
    end
  end

  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  # root "posts#index"
end
