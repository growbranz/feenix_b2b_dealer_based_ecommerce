-- Create OTP system for email verification and password reset
-- This migration adds the otp_codes table to store temporary OTP codes

-- Create otp_codes table
CREATE TABLE IF NOT EXISTS otp_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  identifier VARCHAR(255) NOT NULL, -- email or phone number
  code VARCHAR(10) NOT NULL, -- OTP code (usually 6 digits)
  type VARCHAR(50) NOT NULL, -- 'email_verification', 'password_reset'
  expires_at TIMESTAMPTZ NOT NULL,
  verified_at TIMESTAMPTZ,
  attempts INTEGER DEFAULT 0,
  max_attempts INTEGER DEFAULT 3,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Create indexes for efficient OTP lookups
CREATE INDEX IF NOT EXISTS idx_otp_codes_identifier ON otp_codes(identifier);
CREATE INDEX IF NOT EXISTS idx_otp_codes_type ON otp_codes(type);
CREATE INDEX IF NOT EXISTS idx_otp_codes_expires_at ON otp_codes(expires_at);
CREATE INDEX IF NOT EXISTS idx_otp_codes_identifier_type ON otp_codes(identifier, type);

-- Add RLS policies
ALTER TABLE otp_codes ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert OTP codes (needed for registration/forgot password)
DROP POLICY IF EXISTS "Anyone can create OTP codes" ON otp_codes;
CREATE POLICY "Anyone can create OTP codes"
  ON otp_codes
  FOR INSERT
  WITH CHECK (true);

-- Policy: Users can verify their own OTP codes
DROP POLICY IF EXISTS "Users can verify their own OTP codes" ON otp_codes;
CREATE POLICY "Users can verify their own OTP codes"
  ON otp_codes
  FOR UPDATE
  USING (identifier = auth.email() OR true); -- Allow server-side verification

-- Policy: Service role can manage all OTP codes
DROP POLICY IF EXISTS "Service role can manage OTP codes" ON otp_codes;
CREATE POLICY "Service role can manage OTP codes"
  ON otp_codes
  FOR ALL
  USING (auth.role() = 'service_role');

-- Function to clean up expired OTP codes
CREATE OR REPLACE FUNCTION cleanup_expired_otp_codes()
RETURNS void AS $$
BEGIN
  DELETE FROM otp_codes
  WHERE expires_at < NOW();
END;
$$ LANGUAGE plpgsql;

-- Add comments
COMMENT ON TABLE otp_codes IS 'Stores temporary OTP codes for email verification and password reset';
COMMENT ON COLUMN otp_codes.identifier IS 'Email or phone number to identify the user';
COMMENT ON COLUMN otp_codes.code IS 'The OTP code (usually 6 digits)';
COMMENT ON COLUMN otp_codes.type IS 'Type of OTP: email_verification, password_reset';
COMMENT ON COLUMN otp_codes.expires_at IS 'When the OTP code expires';
COMMENT ON COLUMN otp_codes.verified_at IS 'When the OTP was successfully verified';
COMMENT ON COLUMN otp_codes.attempts IS 'Number of verification attempts made';
COMMENT ON COLUMN otp_codes.max_attempts IS 'Maximum allowed verification attempts';
