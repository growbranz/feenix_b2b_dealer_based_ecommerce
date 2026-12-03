-- Update email settings to use Resend's free testing domain
UPDATE email_settings
SET
  sender_email = 'onboarding@resend.dev',
  reply_to = 'onboarding@resend.dev'
WHERE sender_email = 'feenixrepair@gmail.com';

-- If no email_settings row exists, insert one
INSERT INTO email_settings (id, sender_name, sender_email, reply_to, provider, enabled)
SELECT
  gen_random_uuid(),
  'Feenix Repair',
  'onboarding@resend.dev',
  'onboarding@resend.dev',
  'resend',
  true
WHERE NOT EXISTS (SELECT 1 FROM email_settings);
