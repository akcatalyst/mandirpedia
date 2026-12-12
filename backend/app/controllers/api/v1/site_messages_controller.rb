require "digest"

# POST /api/v1/site_messages — contact form of paraspur.com and feedback
# screens of our apps (no login). Apps send site: "<app key>", see SiteMessage::SITES.
# Saves the message, then emails it. If email fails, the message is still saved.
class Api::V1::SiteMessagesController < Api::V1::BaseController
  include RequestLimits

  limit_requests to: 5, within: 1.hour, name: "site-messages"
  before_action :reject_spam

  def create
    message = SiteMessage.new(message_params.merge(
      ip_hash: Digest::SHA256.hexdigest("#{request.remote_ip}|#{Rails.application.secret_key_base}")[0, 32],
      user_agent: request.user_agent.to_s[0, 255]
    ))

    if SiteMessage.where(email: message.email, message: message.message).where(created_at: 1.hour.ago..).exists?
      return render json: { message: "Message received" }, status: :ok
    end

    message.save!
    deliver(message)
    render json: { message: "Message received", id: message.id }, status: :created
  rescue ActiveRecord::RecordInvalid => e
    render json: { error: { code: "invalid", message: e.record.errors.full_messages.to_sentence } }, status: :unprocessable_entity
  end

  private

  def message_params
    params.permit(:site, :full_name, :email, :phone, :category, :message, :page_url)
          .tap { |p| p[:site] = p[:site].presence || "paraspur.com" }
          .tap { |p| p[:page_url] = p[:page_url].to_s[0, 500] }
  end

  # Bots fill every field; people never see this one.
  def reject_spam
    return if params[:website].blank?

    render json: { message: "Message received" }, status: :ok
  end

  def deliver(message)
    SiteMessageMailer.with(message: message).notify.deliver_now
    message.update_column(:emailed_at, Time.current)
  rescue StandardError => e
    Rails.logger.error("[SiteMessages] email not sent for ##{message.id}: #{e.class}: #{e.message}")
  end
end
