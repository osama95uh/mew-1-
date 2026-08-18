-- ==============================================================================
-- SUPABASE OPTIONAL SEED DATA (PHASE 1)
-- Safe, non-production placeholder data for testing
-- ==============================================================================

-- 1. Initialize Singleton Business Settings (Default row if empty)
INSERT INTO public.business_settings (
  id,
  business_name,
  tagline,
  phone,
  phone_raw,
  whatsapp,
  whatsapp_raw,
  email,
  address,
  market_location,
  opening_hours,
  announcement,
  footer_text,
  logo_url,
  primary_color,
  secondary_color
)
VALUES (
  1,
  'ChinaOnlineBD',
  'এক্সক্লুসিভ কালেকশন ও পাইকারি মার্কেটপ্লেস',
  '+880 1863-333277',
  '01863333277',
  '+880 1863-333277',
  '8801863333277',
  'info@chinaonlinebd.com',
  'ঢাকা চকবাজার ও ইসলামপুর সংলগ্ন পাইকারি মার্কেট হাব, ঢাকা',
  'ইসলামপুর পাইকারি মার্কেট, ঢাকা',
  'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
  'নতুন সিজনের পাইকারি পোশাকের লট প্রস্তুত। সরাসরি ফ্যাক্টরি রেটে অর্ডার করুন।',
  'বাংলাদেশের নির্ভরযোগ্য অনলাইন পাইকারি পোশাক মার্কেটপ্লেস।',
  '',
  '#FF5000',
  '#0F172A'
)
ON CONFLICT (id) DO NOTHING;

-- 2. Sample Categories (Placeholders for fresh Supabase projects)
INSERT INTO public.categories (id, name, slug, image_url, description, active, display_order)
VALUES
  ('c1000000-0000-0000-0000-000000000001', 'ফ্রক', 'frock', 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80', 'গার্লস পার্টি ও ক্যাজুয়াল ফ্রক পাইকারি লট', TRUE, 1),
  ('c1000000-0000-0000-0000-000000000002', '২ পিস', 'two-piece', 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80', 'রেডিমেড টু-পিস সেট কালেকশন', TRUE, 2),
  ('c1000000-0000-0000-0000-000000000003', 'থ্রি-পিস', 'three-piece', 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80', 'এক্সক্লুসিভ জর্জেট ও কটন থ্রি-পিস', TRUE, 3),
  ('c1000000-0000-0000-0000-000000000004', 'লেডিস ড্রেস', 'ladies-dress', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80', 'আধুনিক ডিজাইনের গাউন ও ওয়েস্টার্ন কুর্তি', TRUE, 4)
ON CONFLICT (slug) DO NOTHING;
