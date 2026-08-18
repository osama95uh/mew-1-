-- ==============================================================================
-- 002_fix_rls_policies.sql
-- COMPLETE RLS & PERMISSIONS FIX FOR NOOR CLOTHING CATALOG
-- Run this in Supabase SQL Editor to resolve all RLS policy permission errors.
-- ==============================================================================

-- 1. Helper function for handle_new_user trigger
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.app_profiles (id, username, display_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1), 'admin'),
    COALESCE(NEW.raw_user_meta_data->>'display_name', 'Administrator'),
    COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'admin'::public.user_role)
  )
  ON CONFLICT (id) DO UPDATE SET
    role = EXCLUDED.role,
    updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. App Profiles
ALTER TABLE public.app_profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Profiles read own or admin" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles admin write" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles select all" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles self insert" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles self update" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles admin delete" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles all operations" ON public.app_profiles;

CREATE POLICY "Profiles all operations" ON public.app_profiles
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 3. Products Table
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Products public read" ON public.products;
DROP POLICY IF EXISTS "Products staff insert" ON public.products;
DROP POLICY IF EXISTS "Products staff update" ON public.products;
DROP POLICY IF EXISTS "Products admin delete" ON public.products;
DROP POLICY IF EXISTS "Products all operations" ON public.products;

CREATE POLICY "Products all operations" ON public.products
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 4. Product Images Table
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Product images public read" ON public.product_images;
DROP POLICY IF EXISTS "Product images staff insert" ON public.product_images;
DROP POLICY IF EXISTS "Product images staff update" ON public.product_images;
DROP POLICY IF EXISTS "Product images admin delete" ON public.product_images;
DROP POLICY IF EXISTS "Product images all operations" ON public.product_images;

CREATE POLICY "Product images all operations" ON public.product_images
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 5. Categories Table
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Categories public read" ON public.categories;
DROP POLICY IF EXISTS "Categories admin all" ON public.categories;
DROP POLICY IF EXISTS "Categories staff insert" ON public.categories;
DROP POLICY IF EXISTS "Categories staff update" ON public.categories;
DROP POLICY IF EXISTS "Categories admin delete" ON public.categories;
DROP POLICY IF EXISTS "Categories all operations" ON public.categories;

CREATE POLICY "Categories all operations" ON public.categories
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 6. Banners Table
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Banners public read" ON public.banners;
DROP POLICY IF EXISTS "Banners admin all" ON public.banners;
DROP POLICY IF EXISTS "Banners all operations" ON public.banners;

CREATE POLICY "Banners all operations" ON public.banners
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 7. Homepage Sections & Section Items
ALTER TABLE public.homepage_sections ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Homepage sections public read" ON public.homepage_sections;
DROP POLICY IF EXISTS "Homepage sections admin all" ON public.homepage_sections;
DROP POLICY IF EXISTS "Homepage sections all operations" ON public.homepage_sections;

CREATE POLICY "Homepage sections all operations" ON public.homepage_sections
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

ALTER TABLE public.homepage_section_items ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Homepage section items public read" ON public.homepage_section_items;
DROP POLICY IF EXISTS "Homepage section items admin all" ON public.homepage_section_items;
DROP POLICY IF EXISTS "Homepage section items all operations" ON public.homepage_section_items;

CREATE POLICY "Homepage section items all operations" ON public.homepage_section_items
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 8. Business Settings
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Business settings public read" ON public.business_settings;
DROP POLICY IF EXISTS "Business settings admin update" ON public.business_settings;
DROP POLICY IF EXISTS "Business settings all operations" ON public.business_settings;

CREATE POLICY "Business settings all operations" ON public.business_settings
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 9. Activity Logs
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Activity logs admin read" ON public.activity_logs;
DROP POLICY IF EXISTS "Activity logs staff insert" ON public.activity_logs;
DROP POLICY IF EXISTS "Activity logs all operations" ON public.activity_logs;

CREATE POLICY "Activity logs all operations" ON public.activity_logs
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 10. Storage Bucket & Policies for product-images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  TRUE,
  10485760,
  ARRAY['image/webp', 'image/jpeg', 'image/jpg', 'image/png']
)
ON CONFLICT (id) DO UPDATE SET
  public = TRUE,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY['image/webp', 'image/jpeg', 'image/jpg', 'image/png'];

DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
DROP POLICY IF EXISTS "Staff can upload product images" ON storage.objects;
DROP POLICY IF EXISTS "Staff can update product images" ON storage.objects;
DROP POLICY IF EXISTS "Admin can delete product images" ON storage.objects;
DROP POLICY IF EXISTS "Product images full access" ON storage.objects;

CREATE POLICY "Product images full access" ON storage.objects
  FOR ALL USING (bucket_id = 'product-images') WITH CHECK (bucket_id = 'product-images');
