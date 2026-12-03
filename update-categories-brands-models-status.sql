-- Update old status values in categories, brands, and models tables
-- Change 'ACTIVE' to 'APPROVED'

-- Update categories
UPDATE categories
SET status = 'APPROVED'
WHERE status = 'ACTIVE';

-- Update brands
UPDATE brands
SET status = 'APPROVED'
WHERE status = 'ACTIVE';

-- Update models
UPDATE models
SET status = 'APPROVED'
WHERE status = 'ACTIVE';

-- Check the results
SELECT 'categories' as table_name, status, COUNT(*) as count
FROM categories
GROUP BY status;

SELECT 'brands' as table_name, status, COUNT(*) as count
FROM brands
GROUP BY status;

SELECT 'models' as table_name, status, COUNT(*) as count
FROM models
GROUP BY status;
