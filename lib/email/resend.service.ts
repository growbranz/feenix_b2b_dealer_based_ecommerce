import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export interface EmailOptions {
  to: string | string[]
  subject: string
  html: string
  text?: string
  tags?: Array<{ name: string; value: string }>
}

export async function sendEmail(options: EmailOptions) {
  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not configured')
    return { data: null, error: { message: 'Email service not configured' } }
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL || 'noreply@feenixrepair.com'

  const { data, error } = await resend.emails.send({
    from: `Feenix Repair <${fromEmail}>`,
    to: Array.isArray(options.to) ? options.to : [options.to],
    subject: options.subject,
    html: options.html,
    text: options.text,
    tags: options.tags,
  })

  if (error) {
    console.error('Email send error:', error)
  }

  return { data, error }
}
