# frozen_string_literal: true

ActiveAdmin.register_page "Dashboard" do
  menu priority: 1, label: proc { I18n.t("active_admin.dashboard") }

  content title: proc { I18n.t("active_admin.dashboard") } do
    total_pages = SharePage.count
    active_pages = SharePage.active.count
    total_views = Visit.human.count
    unique_visitors = Visit.human.distinct.count(:visitor_id)
    total_clicks = Click.human.count
    overall_ctr = unique_visitors.zero? ? 0.0 : (Click.human.distinct.count(:visitor_id).to_f / unique_visitors * 100).round(1)

    columns do
      column do
        panel "Share Pages" do
          para "#{active_pages} active / #{total_pages} total"
        end
      end
      column do
        panel "Page Views" do
          para total_views
        end
      end
      column do
        panel "Unique Visitors" do
          para unique_visitors
        end
      end
      column do
        panel "App Clicks" do
          para "#{total_clicks} (#{overall_ctr}% CTR)"
        end
      end
    end

    columns do
      column do
        panel "Users by App" do
          today = Time.current.beginning_of_day
          users = AppUser.group(:app_name).count
          new_this_week = AppUser.where("created_at > ?", 7.days.ago).group(:app_name).count
          active_today = AppUser.where("last_sign_in_at > ?", today).group(:app_name).count
          otps_today = LoginOtp.where("created_at > ?", today).group(:app_name, :channel).count

          table_for AppAuthSetting.order(:app_name) do
            column("App") { |s| link_to s.display_name, admin_app_users_path(q: { app_name_eq: AppSource::APPS[s.app_name.to_sym] }) }
            column("Users") { |s| users[s.app_name] || 0 }
            column("New (7 days)") { |s| new_this_week[s.app_name] || 0 }
            column("Logged in today") { |s| active_today[s.app_name] || 0 }
            column("Email OTPs today") { |s| otps_today[[s.app_name, "email"]] || 0 }
            column("WhatsApp OTPs today") { |s| otps_today[[s.app_name, "whatsapp"]] || 0 }
            column("Login options") { |s| s.login_methods.map(&:titleize).join(" + ").presence || "None" }
          end
          para "Brevo free plan: 300 emails/day across all apps. Sent today: #{LoginOtp.channel_email.where('created_at > ?', today).count}",
               style: "font-size: 12px; color: #666;"
        end
      end
    end

    columns do
      column do
        panel "Apps: Displayed vs Clicked" do
          shown_counts = SharePageApp.visible.group(:app_id).count
          click_counts = Click.human.group(:app_id).count
          table_for App.active.ordered do
            column("App") { |app| app.name }
            column("Displayed on Pages") { |app| shown_counts[app.id] || 0 }
            column("Clicks") { |app| click_counts[app.id] || 0 }
          end
        end
      end

      column do
        panel "Campaigns" do
          table_for Campaign.active do
            column("Campaign") { |c| link_to c.name, admin_campaign_path(c) }
            column("Pages") { |c| c.share_pages.count }
            column("Views") { |c| Visit.where(share_page_id: c.share_page_ids, is_bot: false).count }
            column("Clicks") { |c| Click.human.where(share_page_id: c.share_page_ids).count }
          end
        end

        panel "Platforms" do
          table_for SharePage.group(:platform).count.sort_by { |_, v| -v } do
            column("Platform") { |row| row[0].presence || "unspecified" }
            column("Share Pages") { |row| row[1] }
          end
        end
      end
    end

    # Top content in Mehndi, Prompt AI and Wallpapers, from what the apps send.
    columns do
      [[Mehndi::Design, "Mehndi Design", "Saves", :admin_mehndi_design_path],
       [PromptAi::Prompt, "Prompt AI", "Copies", :admin_ai_prompt_path],
       [Wallpaper::Item, "Wallpapers", "Uses", :admin_wallpaper_path]].each do |klass, label, use, path|
        column do
          klass.refresh_trending_if_stale!
          panel "#{label}: trending this week" do
            top = klass.where("trending_score > 0").reorder(trending_score: :desc).limit(10)
            if top.empty?
              para "Nothing yet. Counts appear once the app sends them."
            else
              table_for top do
                column("Title") { |item| link_to item.title.truncate(40), send(path, item) }
                column("Views") { |item| number_with_delimiter(item.views_count) }
                column(use) { |item| number_with_delimiter(item.uses_count) }
                column("Shares") { |item| number_with_delimiter(item.shares_count) }
                column("Likes") { |item| number_with_delimiter(item.likes_count) }
              end
            end
          end
        end
      end
    end

    columns do
      column do
        panel "Careers & Recruitment" do
          h3 "#{CareerApplication.applied.count} new applications"
          para "Manage job openings, candidates, interviews, and recruitment settings."
          para link_to("Open Careers dashboard", admin_career_dashboard_path, class: "button")
        end
      end

      column do
        panel "Quick actions" do
          ul do
            li link_to("Create a new job", new_admin_career_job_path)
            li link_to("Review applications", admin_career_applications_path)
            li link_to("View interviews", admin_career_interviews_path)
            li link_to("Careers settings", admin_career_settings_path)
          end
        end
      end
    end
  end
end
