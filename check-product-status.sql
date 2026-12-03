-- Diagnostic script to check current product_status enum
-- Run this first to see what values are in the enum

SELECT enumlabel
FROM pg_enum
WHERE enumtypid = 'product_status'::regtype
ORDER BY enumsortorder;

-- Check products table structure
SELECT column_name, data_type, column_default
FROM information_schema.columns
WHERE table_name = 'products'
  AND column_name = 'status';

-- Check if the new columns exist
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'products'
  AND column_name IN ('rejection_reason', 'approved_at', 'submitted_at');

-- Check current product statuses
SELECT status, COUNT(*) as count
FROM products
GROUP BY status;
