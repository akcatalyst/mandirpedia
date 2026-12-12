# Emails each website contact message to our inbox. Reply-To is the sender,
# so answering the email goes straight to them.
class SiteMessageMailer < ApplicationMailer
  INBOX = "akcatalystsoftware@gmail.com"

  def notify
    @message = params[:message]
    from = ENV["MAIL_FROM"].presence
    mail(
      to: ENV.fetch("CONTACT_INBOX", INBOX),
      from: from ? email_address_with_name(from, @message.site) : self.class.default[:from],
      reply_to: email_address_with_name(@message.email, @message.full_name),
      subject: "[#{@message.site}] #{@message.category} – #{@message.full_name}"
    )
  end
end
