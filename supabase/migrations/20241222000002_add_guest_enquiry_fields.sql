-- ============================================================================
-- Add guest name and phone columns to enquiries table
-- Allows non-logged-in users to submit enquiries with their contact details
-- ============================================================================

-- Make buyer_id nullable to allow guest enquiries
ALTER TABLE enquiries ALTER COLUMN buyer_id DROP NOT NULL;

-- Add guest_name column (nullable)
ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS guest_name TEXT;

-- Add guest_phone column (nullable)
ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS guest_phone TEXT;

-- Create index for better performance on guest enquiries
CREATE INDEX IF NOT EXISTS idx_enquiries_guest_name ON enquiries(guest_name);
CREATE INDEX IF NOT EXISTS idx_enquiries_guest_phone ON enquiries(guest_phone);
