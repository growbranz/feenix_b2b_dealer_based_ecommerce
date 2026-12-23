-- Add phone verification support to OTP system
-- This migration extends the existing otp_codes table to support SMS-based OTP via Fast2SMS

-- Update the type column to include phone_verification
-- Note: PostgreSQL ENUM types cannot be easily modified, so we'll use a CHECK constraint instead
-- The existing records with 'email_verification' and 'password_reset' will continue to work

-- Add a CHECK constraint to validate OTP types
ALTER TABLE otp_codes
ADD CONSTRAINT check_otp_type
CHECK (type IN ('email_verification', 'password_reset', 'phone_verification', 'phone_password_reset'));

-- Add Fast2SMS tracking fields
ALTER TABLE otp_codes
ADD COLUMN IF NOT EXISTS fast2sms_request_id VARCHAR(100),
ADD COLUMN IF NOT EXISTS fast2sms_channel VARCHAR(20) DEFAULT 'sms',
ADD COLUMN IF NOT EXISTS delivery_status VARCHAR(20) DEFAULT 'pending';

-- Update max_attempts default to 5 for new records
ALTER TABLE otp_codes
ALTER COLUMN max_attempts SET DEFAULT 5;

-- Add index for fast2sms_request_id for tracking
CREATE INDEX IF NOT EXISTS idx_otp_codes_fast2sms_request_id ON otp_codes(fast2sms_request_id);

-- Add index for delivery_status
CREATE INDEX IF NOT EXISTS idx_otp_codes_delivery_status ON otp_codes(delivery_status);

-- Add comment to document the new fields
COMMENT ON COLUMN otp_codes.fast2sms_request_id IS 'Request ID from Fast2SMS API for tracking and debugging';
COMMENT ON COLUMN otp_codes.fast2sms_channel IS 'Channel used: sms or whatsapp (for future use)';
COMMENT ON COLUMN otp_codes.delivery_status IS 'Delivery status: pending, delivered, failed';
COMMENT ON COLUMN otp_codes.max_attempts IS 'Maximum allowed verification attempts (default: 5)';
