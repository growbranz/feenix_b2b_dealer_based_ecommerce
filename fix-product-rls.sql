-- Fix RLS policies for products table
-- This will remove all existing policies and recreate them correctly

-- Step 1: Drop all existing policies on products
DROP POLICY IF EXISTS "Dealers can insert products" ON products;
DROP POLICY IF EXISTS "Dealers can update own products" ON products;
DROP POLICY IF EXISTS "Dealers can delete own products" ON products;
DROP POLICY IF EXISTS "Dealers can select own products" ON products;
DROP POLICY IF EXISTS products_public_read ON products;
DROP POLICY IF EXISTS products_authenticated_read ON products;

-- Step 2: Enable RLS on products
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Step 3: Create new policies

-- Policy 1: Allow authenticated users to view approved products
CREATE POLICY "products_public_read" ON products
  FOR SELECT
  TO public
  USING (status = 'APPROVED');

-- Policy 2: Allow dealers to insert their own products
CREATE POLICY "Dealers can insert products" ON products
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = dealer_id
  );

-- Policy 3: Allow dealers to update their own products
CREATE POLICY "Dealers can update own products" ON products
  FOR UPDATE
  TO authenticated
  USING (
    auth.uid() = dealer_id
  )
  WITH CHECK (
    auth.uid() = dealer_id
  );

-- Policy 4: Allow dealers to delete their own products
CREATE POLICY "Dealers can delete own products" ON products
  FOR DELETE
  TO authenticated
  USING (
    auth.uid() = dealer_id
  );

-- Policy 5: Allow dealers to select their own products (all statuses)
CREATE POLICY "Dealers can select own products" ON products
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() = dealer_id
  );

-- Policy 6: Allow service role to bypass RLS (for admin operations)
CREATE POLICY "Service role full access" ON products
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
