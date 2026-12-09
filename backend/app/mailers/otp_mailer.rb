class OtpMailer < ApplicationMailer
  def login_code
    @app = params[:app_setting]
    @code = params[:code]
    @minutes = (LoginOtp::TTL / 60).to_i

    from = ENV["MAIL_FROM"].presence
    from = email_address_with_name(from, @app.display_name) if from

    mail(
      to: params[:email],
      from: from || self.class.default[:from],
      subject: "#{@code} is your #{@app.display_name} login code"
    )
  end
end
