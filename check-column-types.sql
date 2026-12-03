-- Check column types for status columns
SELECT
  table_name,
  column_name,
  data_type,
  udt_name
FROM information_schema.columns
WHERE table_name IN ('categories', 'brands', 'models')
  AND column_name = 'status';
