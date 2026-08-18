# Supabase Backend Setup Guide (Phase 1)

This guide walks you through connecting your Supabase project to this wholesale clothing marketplace.

---

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and log in to your account.
2. Click **"New Project"**.
3. Choose your Organization, enter a **Name** (e.g. `chinaonlinebd-wholesale`), set a secure **Database Password**, and select your nearest region (e.g. `Singapore (ap-southeast-1)`).
4. Click **"Create new project"** and wait ~2 minutes for provisioning to complete.

---

## 2. Retrieve Project URL & Browser-Safe Anon Key

1. In your Supabase project dashboard, navigate to **Project Settings** (gear icon) → **API**.
2. Under **Project URL**, copy the URL (e.g. `https://xyzcompany.supabase.co`).
3. Under **Project API Keys**, locate the `anon` / `public` key (do **NOT** use `service_role`!).
4. Copy the `anon` key string.

> ⚠️ **CRITICAL SECURITY NOTE**: Never place the `service_role` secret key in frontend code, environment files committed to git, or chat prompts. The browser only needs the public `anon` key, which is guarded by PostgreSQL Row Level Security (RLS).

---

## 3. Run the Database Migration

1. In the Supabase dashboard, click on the **SQL Editor** tab (left sidebar).
2. Click **"New query"**.
3. Open the file `supabase/migrations/001_initial_schema.sql` in this project, copy its entire content, and paste it into the SQL Editor.
4. Click **"Run"** (or press `Cmd/Ctrl + Enter`).
5. Verify the output displays `Success. No rows returned`.

This migration automatically creates:
- `app_profiles` (Role-based access control table: `admin` and `moderator`)
- `categories` (Wholesale categories)
- `products` (Product specifications, fabric, sizes, codes)
- `product_images` (Multi-image gallery with ordering and primary photo flags)
- `business_settings` (Singleton contact and showroom configuration)
- `banners` & `homepage_sections` (Homepage customization)
- `activity_logs` (Audit trails)
- Performance indexes and automatic `updated_at` triggers
- `is_admin()` and `is_moderator_or_admin()` security helper functions
- Row Level Security (RLS) policies on all tables
- `product-images` storage bucket with public read access and staff write access

---

## 4. (Optional) Run Seed Data

If you want default categories and business settings initialized in your fresh Supabase database:

1. In the Supabase **SQL Editor**, create a new query.
2. Copy and paste the contents of `supabase/seed.sql`.
3. Click **"Run"**.

---

## 5. Verify Storage Bucket

1. In the Supabase dashboard, navigate to **Storage** in the left sidebar.
2. Verify that the `product-images` bucket exists and has **Public** visibility enabled.
3. If it is not listed, the migration has a bucket creation script, or you can click **"New bucket"**, name it `product-images`, and toggle **Public bucket** ON.

---

## 6. Configure Environment Variables

Create or edit your local `.env` file in the root of the project:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key-here
```

---

## 7. Start the Development Server

Run the development server:

```bash
npm run dev
```

---

## 8. Verifying the Connection

Open your browser's developer tools console (`F12`):
- If the environment variables are not set or are empty, the app will display a friendly informational notice and seamlessly run in the existing local mode.
- When `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are provided, the `supabase` client singleton (`src/lib/supabase.ts`) will be connected and ready for Phase 2 services integration.
