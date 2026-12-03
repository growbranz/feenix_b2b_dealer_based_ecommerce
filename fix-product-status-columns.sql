-- Add missing columns to products table
-- This doesn't change the enum, just adds the missing columns

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS rejection_reason TEXT;

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS approved_at TIMESTAMPTZ;

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMPTZ;

-- Add comments
COMMENT ON COLUMN products.rejection_reason IS 'Reason for product rejection';
COMMENT ON COLUMN products.approved_at IS 'Timestamp when product was approved';
COMMENT ON COLUMN products.submitted_at IS 'Timestamp when product was submitted for approval';

-- Check current enum type
-- Run this separately to see what values are in the enum:
-- SELECT enumlabel FROM pg_enum WHERE enumtypid = 'product_status'::regtype ORDER BY enumsortorder;
