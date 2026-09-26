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
  end
end
