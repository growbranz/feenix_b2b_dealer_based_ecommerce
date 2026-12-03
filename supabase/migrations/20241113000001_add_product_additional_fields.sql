-- Add additional fields to products table
-- These fields are needed for the product creation form

-- Add compatible_models column
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS compatible_models TEXT;

-- Add oem_number column
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS oem_number VARCHAR(255);

-- Add comment
COMMENT ON COLUMN products.compatible_models IS 'List of compatible device models for this product';
COMMENT ON COLUMN products.oem_number IS 'Original Equipment Manufacturer part number';
