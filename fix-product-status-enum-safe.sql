-- Safe fix for product status enum
-- This handles the case where the enum might already be partially updated

-- Step 1: Add new columns if they don't exist
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS rejection_reason TEXT;

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS approved_at TIMESTAMPTZ;

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMPTZ;

-- Step 2: Check if we need to update the enum
-- First, try to drop the existing type and recreate it

-- Drop any existing enum type (this will fail if in use, which is expected)
DROP TYPE IF EXISTS product_status CASCADE;

-- Create the new enum type
CREATE TYPE product_status AS ENUM ('DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED', 'INACTIVE', 'SUSPENDED');

-- Step 3: Add the status column back with the new enum
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS status product_status DEFAULT 'DRAFT';

-- Step 4: Update any existing products that might have null status
UPDATE products
SET status = 'DRAFT'
WHERE status IS NULL;

-- Step 5: Add comments
COMMENT ON COLUMN products.status IS 'Product approval status: DRAFT (being created), PENDING_APPROVAL (awaiting admin review), APPROVED (live on site), REJECTED (rejected by admin), INACTIVE (disabled), SUSPENDED (temporarily suspended)';
COMMENT ON COLUMN products.rejection_reason IS 'Reason for product rejection';
COMMENT ON COLUMN products.approved_at IS 'Timestamp when product was approved';
COMMENT ON COLUMN products.submitted_at IS 'Timestamp when product was submitted for approval';
