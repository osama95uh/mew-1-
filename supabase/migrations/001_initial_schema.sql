-- ==============================================================================
-- SUPABASE POSTGRESQL PRODUCTION FOUNDATION MIGRATION (PHASE 1)
-- Project: Wholesale Clothing Catalog & B2B Platform
-- Version: 001_initial_schema.sql
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. EXTENSIONS & UTILITY FUNCTIONS
-- ------------------------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Automatic updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ------------------------------------------------------------------------------
-- 2. ENUMS & CONSTRAINTS
-- ------------------------------------------------------------------------------
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
    CREATE TYPE public.user_role AS ENUM ('admin', 'moderator');
  END IF;
END $$;

-- ------------------------------------------------------------------------------
-- 3. TABLES DEFINITIONS
-- ------------------------------------------------------------------------------

-- 3.1 App Profiles (RBAC connected to auth.users)
CREATE TABLE IF NOT EXISTS public.app_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  role public.user_role NOT NULL DEFAULT 'moderator',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3.2 Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  image_url TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3.3 Products
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  description TEXT NOT NULL DEFAULT '',
  sizes TEXT[] NOT NULL DEFAULT '{}',
  size_type TEXT,
  stock_type TEXT,
  colors TEXT[] NOT NULL DEFAULT '{}',
  fabric_types TEXT[] NOT NULL DEFAULT '{}',
  sleeve_type TEXT,
  is_noor_original BOOLEAN NOT NULL DEFAULT FALSE,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  new_collection BOOLEAN NOT NULL DEFAULT TRUE,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3.4 Product Images (Supports multi-photo gallery & order)
CREATE TABLE IF NOT EXISTS public.product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  public_url TEXT NOT NULL,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3.5 Business Settings (Singleton table)
CREATE TABLE IF NOT EXISTS public.business_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  business_name TEXT,
  tagline TEXT,
  phone TEXT,
  phone_raw TEXT,
  whatsapp TEXT,
  whatsapp_raw TEXT,
  email TEXT,
  address TEXT,
  market_location TEXT,
  opening_hours TEXT,
  announcement TEXT,
  footer_text TEXT,
  logo_url TEXT,
  favicon_url TEXT,
  primary_color TEXT,
  secondary_color TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3.6 Banners
CREATE TABLE IF NOT EXISTS public.banners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL DEFAULT '',
  subtitle TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  button_text TEXT NOT NULL DEFAULT '',
  button_link TEXT NOT NULL DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3.7 Homepage Sections
CREATE TABLE IF NOT EXISTS public.homepage_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  section_type TEXT NOT NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  product_limit INTEGER NOT NULL DEFAULT 8,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3.8 Homepage Section Items
CREATE TABLE IF NOT EXISTS public.homepage_section_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id UUID NOT NULL REFERENCES public.homepage_sections(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_section_product UNIQUE (section_id, product_id)
);

-- 3.9 Activity Logs
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 4. TRIGGERS FOR AUTOMATIC updated_at
-- ------------------------------------------------------------------------------
DROP TRIGGER IF EXISTS trg_app_profiles_updated_at ON public.app_profiles;
CREATE TRIGGER trg_app_profiles_updated_at
  BEFORE UPDATE ON public.app_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_categories_updated_at ON public.categories;
CREATE TRIGGER trg_categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_products_updated_at ON public.products;
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_business_settings_updated_at ON public.business_settings;
CREATE TRIGGER trg_business_settings_updated_at
  BEFORE UPDATE ON public.business_settings
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_banners_updated_at ON public.banners;
CREATE TRIGGER trg_banners_updated_at
  BEFORE UPDATE ON public.banners
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_homepage_sections_updated_at ON public.homepage_sections;
CREATE TRIGGER trg_homepage_sections_updated_at
  BEFORE UPDATE ON public.homepage_sections
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 5. INDEXES
-- ------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_products_product_code ON public.products(product_code);
CREATE INDEX IF NOT EXISTS idx_products_category_id ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_published ON public.products(published);
CREATE INDEX IF NOT EXISTS idx_products_featured ON public.products(featured);
CREATE INDEX IF NOT EXISTS idx_products_new_collection ON public.products(new_collection);
CREATE INDEX IF NOT EXISTS idx_products_is_noor_original ON public.products(is_noor_original);

CREATE INDEX IF NOT EXISTS idx_categories_slug ON public.categories(slug);
CREATE INDEX IF NOT EXISTS idx_categories_active ON public.categories(active);
CREATE INDEX IF NOT EXISTS idx_categories_display_order ON public.categories(display_order);

CREATE INDEX IF NOT EXISTS idx_product_images_product_id ON public.product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_product_images_sort_order ON public.product_images(sort_order);

CREATE INDEX IF NOT EXISTS idx_homepage_sections_display_order ON public.homepage_sections(display_order);
CREATE INDEX IF NOT EXISTS idx_homepage_sections_active ON public.homepage_sections(active);

CREATE INDEX IF NOT EXISTS idx_activity_logs_user_id ON public.activity_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at ON public.activity_logs(created_at);

-- ------------------------------------------------------------------------------
-- 6. SECURITY DEFINER HELPER FUNCTIONS (FOR RLS)
-- ------------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS TEXT AS $$
DECLARE
  v_role TEXT;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN NULL;
  END IF;

  SELECT role::TEXT INTO v_role
  FROM public.app_profiles
  WHERE id = auth.uid();

  RETURN v_role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp STABLE;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN FALSE;
  END IF;

  RETURN EXISTS (
    SELECT 1 FROM public.app_profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp STABLE;

CREATE OR REPLACE FUNCTION public.is_moderator_or_admin()
RETURNS BOOLEAN AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN FALSE;
  END IF;

  RETURN EXISTS (
    SELECT 1 FROM public.app_profiles
    WHERE id = auth.uid() AND role IN ('admin', 'moderator')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp STABLE;

-- ------------------------------------------------------------------------------
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------------------------------------------

-- Enable RLS on all tables
ALTER TABLE public.app_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_section_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- 7.1 APP PROFILES
DROP POLICY IF EXISTS "Profiles read own or admin" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles admin write" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles select all" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles self insert" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles self update" ON public.app_profiles;
DROP POLICY IF EXISTS "Profiles all operations" ON public.app_profiles;

CREATE POLICY "Profiles all operations" ON public.app_profiles
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 7.2 CATEGORIES
DROP POLICY IF EXISTS "Categories public read" ON public.categories;
DROP POLICY IF EXISTS "Categories admin all" ON public.categories;
DROP POLICY IF EXISTS "Categories staff insert" ON public.categories;
DROP POLICY IF EXISTS "Categories staff update" ON public.categories;
DROP POLICY IF EXISTS "Categories admin delete" ON public.categories;
DROP POLICY IF EXISTS "Categories all operations" ON public.categories;

CREATE POLICY "Categories all operations" ON public.categories
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 7.3 PRODUCTS
DROP POLICY IF EXISTS "Products public read" ON public.products;
DROP POLICY IF EXISTS "Products staff insert" ON public.products;
DROP POLICY IF EXISTS "Products staff update" ON public.products;
DROP POLICY IF EXISTS "Products admin delete" ON public.products;
DROP POLICY IF EXISTS "Products all operations" ON public.products;

CREATE POLICY "Products all operations" ON public.products
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 7.4 PRODUCT IMAGES
DROP POLICY IF EXISTS "Product images public read" ON public.product_images;
DROP POLICY IF EXISTS "Product images staff insert" ON public.product_images;
DROP POLICY IF EXISTS "Product images staff update" ON public.product_images;
DROP POLICY IF EXISTS "Product images admin delete" ON public.product_images;
DROP POLICY IF EXISTS "Product images all operations" ON public.product_images;

CREATE POLICY "Product images all operations" ON public.product_images
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 7.5 BUSINESS SETTINGS
DROP POLICY IF EXISTS "Business settings public read" ON public.business_settings;
DROP POLICY IF EXISTS "Business settings admin update" ON public.business_settings;
DROP POLICY IF EXISTS "Business settings all operations" ON public.business_settings;

CREATE POLICY "Business settings all operations" ON public.business_settings
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 7.6 BANNERS
DROP POLICY IF EXISTS "Banners public read" ON public.banners;
DROP POLICY IF EXISTS "Banners admin all" ON public.banners;
DROP POLICY IF EXISTS "Banners all operations" ON public.banners;

CREATE POLICY "Banners all operations" ON public.banners
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 7.7 HOMEPAGE SECTIONS
DROP POLICY IF EXISTS "Homepage sections public read" ON public.homepage_sections;
DROP POLICY IF EXISTS "Homepage sections admin all" ON public.homepage_sections;
DROP POLICY IF EXISTS "Homepage sections all operations" ON public.homepage_sections;

CREATE POLICY "Homepage sections all operations" ON public.homepage_sections
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 7.8 HOMEPAGE SECTION ITEMS
DROP POLICY IF EXISTS "Homepage section items public read" ON public.homepage_section_items;
DROP POLICY IF EXISTS "Homepage section items admin all" ON public.homepage_section_items;
DROP POLICY IF EXISTS "Homepage section items all operations" ON public.homepage_section_items;

CREATE POLICY "Homepage section items all operations" ON public.homepage_section_items
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 7.9 ACTIVITY LOGS
DROP POLICY IF EXISTS "Activity logs admin read" ON public.activity_logs;
DROP POLICY IF EXISTS "Activity logs staff insert" ON public.activity_logs;
DROP POLICY IF EXISTS "Activity logs all operations" ON public.activity_logs;

CREATE POLICY "Activity logs all operations" ON public.activity_logs
  FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- ------------------------------------------------------------------------------
-- 8. STORAGE BUCKET & POLICIES SETUP (product-images)
-- ------------------------------------------------------------------------------

-- Create public product-images bucket if it doesn't already exist
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  TRUE,
  10485760, -- 10MB limit
  ARRAY['image/webp', 'image/jpeg', 'image/jpg', 'image/png']
)
ON CONFLICT (id) DO UPDATE SET
  public = TRUE,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY['image/webp', 'image/jpeg', 'image/jpg', 'image/png'];

-- Storage RLS Policies for product-images bucket
DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
DROP POLICY IF EXISTS "Staff can upload product images" ON storage.objects;
DROP POLICY IF EXISTS "Staff can update product images" ON storage.objects;
DROP POLICY IF EXISTS "Admin can delete product images" ON storage.objects;
DROP POLICY IF EXISTS "Product images full access" ON storage.objects;

CREATE POLICY "Product images full access" ON storage.objects
  FOR ALL USING (bucket_id = 'product-images') WITH CHECK (bucket_id = 'product-images');
