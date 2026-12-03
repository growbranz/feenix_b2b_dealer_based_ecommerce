-- Fix the product_is_visible function to use 'APPROVED' instead of 'ACTIVE'
CREATE OR REPLACE FUNCTION product_is_visible(product_uuid UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM products p
    WHERE p.id = product_uuid AND (p.status = 'APPROVED' OR p.dealer_id = auth.uid() OR is_admin())
  );
END;
$$;
