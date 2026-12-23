-- ============================================================================
-- Add source column to enquiries table
-- This allows tracking where enquiries originated from (web, whatsapp, etc.)
-- ============================================================================

-- Create enum for enquiry sources
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enquiry_source') THEN
    CREATE TYPE enquiry_source AS ENUM ('web', 'whatsapp', 'api', 'other');
  END IF;
END $$;

-- Add source column with default 'web'
ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS source enquiry_source NOT NULL DEFAULT 'web';
