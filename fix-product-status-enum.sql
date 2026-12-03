-- Fix product status enum migration
-- This updates the product_status enum from old values to new approval workflow statuses

-- Step 1: Add new columns if they don't exist
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS rejection_reason TEXT;

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS approved_at TIMESTAMPTZ;

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMPTZ;

-- Step 2: Remove default value from status column
ALTER TABLE products
  ALTER COLUMN status DROP DEFAULT;

-- Step 3: Create new enum type
CREATE TYPE product_status_new AS ENUM ('DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED', 'INACTIVE', 'SUSPENDED');

-- Step 4: Alter the status column to use the new enum
ALTER TABLE products
  ALTER COLUMN status TYPE product_status_new
  USING
    CASE status
      WHEN 'ACTIVE' THEN 'APPROVED'::product_status_new
      WHEN 'INACTIVE' THEN 'INACTIVE'::product_status_new
      WHEN 'OUT_OF_STOCK' THEN 'APPROVED'::product_status_new
      ELSE 'DRAFT'::product_status_new
    END;

-- Step 5: Add default value to the new enum
ALTER TABLE products
  ALTER COLUMN status SET DEFAULT 'DRAFT';

-- Step 6: Drop the old enum
DROP TYPE IF EXISTS product_status;

-- Step 7: Rename the new enum to the original name
ALTER TYPE product_status_new RENAME TO product_status;

-- Step 8: Add comments
COMMENT ON COLUMN products.status IS 'Product approval status: DRAFT (being created), PENDING_APPROVAL (awaiting admin review), APPROVED (live on site), REJECTED (rejected by admin), INACTIVE (disabled), SUSPENDED (temporarily suspended)';
COMMENT ON COLUMN products.rejection_reason IS 'Reason for product rejection';
COMMENT ON COLUMN products.approved_at IS 'Timestamp when product was approved';
COMMENT ON COLUMN products.submitted_at IS 'Timestamp when product was submitted for approval';
