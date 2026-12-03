-- Check categories status enum
SELECT enumlabel
FROM pg_enum
WHERE enumtypid = (
  SELECT udt_name::regtype
  FROM information_schema.columns
  WHERE table_name = 'categories' AND column_name = 'status'
)
ORDER BY enumsortorder;

-- Check brands status enum
SELECT enumlabel
FROM pg_enum
WHERE enumtypid = (
  SELECT udt_name::regtype
  FROM information_schema.columns
  WHERE table_name = 'brands' AND column_name = 'status'
)
ORDER BY enumsortorder;

-- Check models status enum
SELECT enumlabel
FROM pg_enum
WHERE enumtypid = (
  SELECT udt_name::regtype
  FROM information_schema.columns
  WHERE table_name = 'models' AND column_name = 'status'
)
ORDER BY enumsortorder;

-- Check actual data in these tables
SELECT 'categories' as table_name, status, COUNT(*) as count
FROM categories
GROUP BY status;

SELECT 'brands' as table_name, status, COUNT(*) as count
FROM brands
GROUP BY status;

SELECT 'models' as table_name, status, COUNT(*) as count
FROM models
GROUP BY status;
