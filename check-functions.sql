-- Check functions that might reference 'ACTIVE'
SELECT
  routine_name,
  routine_type
FROM information_schema.routines
WHERE routine_schema = 'public'
  AND (routine_definition ILIKE '%ACTIVE%' OR routine_definition ILIKE '%status%');
