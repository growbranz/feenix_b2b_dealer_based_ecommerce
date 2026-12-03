-- Find all functions, triggers, and views that reference 'ACTIVE'
SELECT 
  'function' as object_type,
  routine_name as name,
  routine_definition as definition
FROM information_schema.routines
WHERE routine_schema = 'public'
  AND routine_definition ILIKE '%''ACTIVE''%'

UNION ALL

SELECT 
  'view' as object_type,
  table_name as name,
  view_definition as definition
FROM information_schema.views
WHERE table_schema = 'public'
  AND view_definition ILIKE '%''ACTIVE''%'

UNION ALL

SELECT 
  'trigger' as object_type,
  trigger_name as name,
  action_statement as definition
FROM information_schema.triggers
WHERE trigger_schema = 'public'
  AND action_statement ILIKE '%''ACTIVE''%';
