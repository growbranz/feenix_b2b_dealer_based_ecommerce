-- Check all status enums in the database

-- Check categories status enum
SELECT 'categories' as table_name, enumlabel
FROM pg_enum
WHERE enumtypid = (
  SELECT udt_name::regtype
  FROM information_schema.columns
  WHERE table_name = 'categories' AND column_name = 'status'
)
ORDER BY enumsortorder;

-- Check brands status enum
SELECT 'brands' as table_name, enumlabel
FROM pg_enum
WHERE enumtypid = (
  SELECT udt_name::regtype
  FROM information_schema.columns
  WHERE table_name = 'brands' AND column_name = 'status'
)
ORDER BY enumsortorder;

-- Check models status enum
SELECT 'models' as table_name, enumlabel
FROM pg_enum
WHERE enumtypid = (
  SELECT udt_name::regtype
  FROM information_schema.columns
  WHERE table_name = 'models' AND column_name = 'status'
)
ORDER BY enumsortorder;

-- Check current status values in each table
SELECT 'categories' as table_name, status, COUNT(*) as count
FROM categories
GROUP BY status;

SELECT 'brands' as table_name, status, COUNT(*) as count
FROM brands
GROUP BY status;

SELECT 'models' as table_name, status, COUNT(*) as count
FROM models
GROUP BY status;
