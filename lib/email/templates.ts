export const emailTemplates = {
  dealerRegistration: (businessName: string, email: string) => `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Feenix Repair</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { color: white; margin: 0; font-size: 28px; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .status-box { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 4px; }
          .status-box h3 { color: #92400e; margin: 0 0 10px 0; }
          .button { display: inline-block; background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🔧 Feenix Repair</h1>
        </div>
        <div class="content">
          <h2>Welcome to Feenix Repair!</h2>
          <p>Dear ${businessName},</p>
          <p>Thank you for registering your dealer account with Feenix Repair. We're excited to have you join our B2B marketplace for genuine mobile spare parts.</p>
          
          <div class="status-box">
            <h3>⏳ Account Status: Pending Approval</h3>
            <p>Your account is currently under review by our admin team. This process typically takes 1-2 business days.</p>
            <p>You will receive a notification email once your account is approved and ready to use.</p>
          </div>

          <p><strong>What happens next?</strong></p>
          <ul>
            <li>Our team will review your business details</li>
            <li>You'll receive an approval notification email</li>
            <li>Once approved, you can start listing products and receiving orders</li>
          </ul>

          <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/login" class="button">Login to Check Status</a>

          <p>If you have any questions, feel free to contact our support team.</p>

          <div class="footer">
            <p>© 2024 Feenix Repair. All rights reserved.</p>
            <p>This email was sent to ${email}</p>
          </div>
        </div>
      </body>
    </html>
  `,

  dealerApproved: (businessName: string, email: string) => `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Your Account is Approved!</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #059669 0%, #10b981 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { color: white; margin: 0; font-size: 28px; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .status-box { background: #ecfdf5; border-left: 4px solid #10b981; padding: 15px; margin: 20px 0; border-radius: 4px; }
          .status-box h3 { color: #065f46; margin: 0 0 10px 0; }
          .button { display: inline-block; background: linear-gradient(135deg, #059669 0%, #10b981 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🎉 Account Approved!</h1>
        </div>
        <div class="content">
          <h2>Great News, ${businessName}!</h2>
          <p>Your dealer account has been approved and is now active.</p>
          
          <div class="status-box">
            <h3>✅ Account Status: Active</h3>
            <p>You can now access all dealer features and start trading on Feenix Repair.</p>
          </div>

          <p><strong>What you can do now:</strong></p>
          <ul>
            <li>List your products in the marketplace</li>
            <li>Receive and manage orders from buyers</li>
            <li>Track your inventory and sales</li>
            <li>Access dealer dashboard and analytics</li>
          </ul>

          <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/login" class="button">Login to Your Dashboard</a>

          <p>If you need any assistance, our support team is here to help.</p>

          <div class="footer">
            <p>© 2024 Feenix Repair. All rights reserved.</p>
            <p>This email was sent to ${email}</p>
          </div>
        </div>
      </body>
    </html>
  `,

  dealerRejected: (businessName: string, reason?: string) => `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Account Registration Update</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { color: white; margin: 0; font-size: 28px; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .status-box { background: #fef2f2; border-left: 4px solid #ef4444; padding: 15px; margin: 20px 0; border-radius: 4px; }
          .status-box h3 { color: #991b1b; margin: 0 0 10px 0; }
          .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>⚠️ Registration Update</h1>
        </div>
        <div class="content">
          <h2>Regarding Your Registration</h2>
          <p>Dear ${businessName},</p>
          
          <div class="status-box">
            <h3>❌ Account Status: Rejected</h3>
            <p>We regret to inform you that your dealer account registration could not be approved at this time.</p>
          </div>

          ${reason ? `
          <p><strong>Reason:</strong></p>
          <p>${reason}</p>
          ` : ''}

          <p>If you believe this is an error or would like to provide additional information, please contact our support team.</p>

          <div class="footer">
            <p>© 2024 Feenix Repair. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `,

  passwordReset: (resetUrl: string) => `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Reset Your Password</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { color: white; margin: 0; font-size: 28px; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-box { background: #eff6ff; border-left: 4px solid #3b82f6; padding: 15px; margin: 20px 0; border-radius: 4px; }
          .button { display: inline-block; background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🔐 Password Reset</h1>
        </div>
        <div class="content">
          <h2>Reset Your Password</h2>
          <p>We received a request to reset your password for your Feenix Repair account.</p>

          <div class="info-box">
            <p><strong>This link will expire in 1 hour.</strong></p>
            <p>If you didn't request this change, you can safely ignore this email.</p>
          </div>

          <a href="${resetUrl}" class="button">Reset Password</a>

          <p>Or copy and paste this link into your browser:</p>
          <p style="word-break: break-all; color: #3b82f6; font-size: 12px;">${resetUrl}</p>

          <div class="footer">
            <p>© 2024 Feenix Repair. All rights reserved.</p>
            <p>If you have any issues, contact our support team.</p>
          </div>
        </div>
      </body>
    </html>
  `,

  otpVerification: (otp: string, email: string) => `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Verify Your Email</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { color: white; margin: 0; font-size: 28px; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .otp-box { background: #eff6ff; border: 2px solid #3b82f6; padding: 20px; margin: 20px 0; border-radius: 8px; text-align: center; }
          .otp-code { font-size: 36px; font-weight: bold; color: #1e40af; letter-spacing: 8px; margin: 10px 0; }
          .info-box { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 4px; }
          .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🔧 Verify Your Email</h1>
        </div>
        <div class="content">
          <h2>Email Verification</h2>
          <p>Thank you for registering with Feenix Repair. Please use the following OTP code to verify your email address.</p>

          <div class="otp-box">
            <p style="margin: 0 0 10px 0; color: #6b7280;">Your verification code is:</p>
            <div class="otp-code">${otp}</div>
          </div>

          <div class="info-box">
            <p><strong>This code will expire in 10 minutes.</strong></p>
            <p>If you didn't request this verification, you can safely ignore this email.</p>
          </div>

          <p>Enter this code on the verification page to complete your registration.</p>

          <div class="footer">
            <p>© 2024 Feenix Repair. All rights reserved.</p>
            <p>This email was sent to ${email}</p>
          </div>
        </div>
      </body>
    </html>
  `,

  otpPasswordReset: (otp: string, email: string) => `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Reset Your Password</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { color: white; margin: 0; font-size: 28px; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .otp-box { background: #eff6ff; border: 2px solid #3b82f6; padding: 20px; margin: 20px 0; border-radius: 8px; text-align: center; }
          .otp-code { font-size: 36px; font-weight: bold; color: #1e40af; letter-spacing: 8px; margin: 10px 0; }
          .info-box { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 4px; }
          .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🔐 Password Reset</h1>
        </div>
        <div class="content">
          <h2>Reset Your Password</h2>
          <p>We received a request to reset your password for your Feenix Repair account. Please use the following OTP code to proceed.</p>

          <div class="otp-box">
            <p style="margin: 0 0 10px 0; color: #6b7280;">Your password reset code is:</p>
            <div class="otp-code">${otp}</div>
          </div>

          <div class="info-box">
            <p><strong>This code will expire in 10 minutes.</strong></p>
            <p>If you didn't request this change, you can safely ignore this email.</p>
          </div>

          <p>Enter this code on the password reset page to set your new password.</p>

          <div class="footer">
            <p>© 2024 Feenix Repair. All rights reserved.</p>
            <p>This email was sent to ${email}</p>
          </div>
        </div>
      </body>
    </html>
  `,
}

import type { EmailTemplateKey, EmailSettings } from "@/types/email"

export function compileTemplate(template: EmailTemplateKey, data: Record<string, any>, settings?: EmailSettings): { subject: string; html: string } {
  const templateMap: Partial<Record<EmailTemplateKey, (data: any) => string>> = {
    'otp-verification': (d) => emailTemplates.otpVerification(d.otp, d.email),
    'otp-password-reset': (d) => emailTemplates.otpPasswordReset(d.otp, d.email),
    'dealer-approved': (d) => emailTemplates.dealerApproved(d.businessName || d.name, d.email),
    'dealer-rejected': (d) => emailTemplates.dealerRejected(d.businessName || d.name, d.reason),
    'password-reset': (d) => emailTemplates.passwordReset(d.link),
  }

  const templateFn = templateMap[template]
  if (!templateFn) {
    return {
      subject: 'Notification',
      html: `<p>${data.message || 'No content'}</p>`,
    }
  }

  const html = templateFn(data)

  const subjectMap: Partial<Record<EmailTemplateKey, string>> = {
    'otp-verification': 'Verify Your Email',
    'otp-password-reset': 'Reset Your Password',
    'dealer-approved': 'Your Account is Approved',
    'dealer-rejected': 'Account Registration Update',
    'password-reset': 'Reset Your Password',
  }

  return {
    subject: data.subject || subjectMap[template] || 'Notification',
    html,
  }
}
