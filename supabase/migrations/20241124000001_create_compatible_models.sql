-- Create compatible_models table for managing compatible model listings
CREATE TABLE IF NOT EXISTS public.compatible_models (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  model_name TEXT NOT NULL,
  universal_version_code TEXT NOT NULL,
  high_brightness BOOLEAN DEFAULT false,
  glass_quality TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_compatible_models_active ON public.compatible_models(is_active, display_order);
CREATE INDEX IF NOT EXISTS idx_compatible_models_model_name ON public.compatible_models(model_name);
CREATE INDEX IF NOT EXISTS idx_compatible_models_glass_quality ON public.compatible_models(glass_quality);

-- Enable RLS
ALTER TABLE public.compatible_models ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Admins can do everything
CREATE POLICY compatible_models_admin_all ON public.compatible_models
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'ADMIN'
    )
  );

-- Public can read active compatible models
CREATE POLICY compatible_models_public_read ON public.compatible_models
  FOR SELECT TO public
  USING (is_active = true);

-- Trigger function for updated_at
CREATE OR REPLACE FUNCTION public.update_compatible_models_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS tr_compatible_models_updated_at ON public.compatible_models;
CREATE TRIGGER tr_compatible_models_updated_at
  BEFORE UPDATE ON public.compatible_models
  FOR EACH ROW
  EXECUTE FUNCTION public.update_compatible_models_updated_at();

-- Insert sample data
INSERT INTO public.compatible_models (model_name, universal_version_code, high_brightness, glass_quality, display_order)
VALUES
  ('iPhone 14 Pro', 'T66', true, 'Original', 1),
  ('iPhone 14', 'T68', true, 'AAA', 2),
  ('iPhone 13 Pro', 'T62', true, 'Original', 3),
  ('iPhone 13', 'T65', false, 'AAA', 4),
  ('iPhone 12 Pro', 'T58', true, 'Original', 5),
  ('iPhone 12', 'T60', false, 'AAA', 6)
ON CONFLICT DO NOTHING;
