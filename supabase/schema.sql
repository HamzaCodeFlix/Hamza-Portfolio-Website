-- ============================================================
-- SUPABASE SCHEMA FOR HAMZA PORTFOLIO (V3 — FINAL)
-- WARNING: This script DROPS and recreates tables (data reset).
-- Run in Supabase → SQL Editor → New Query → Run
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- DROP EXISTING TABLES (clean install)
-- ============================================================
DROP TABLE IF EXISTS home_stats CASCADE;
DROP TABLE IF EXISTS home_typewriter_titles CASCADE;
DROP TABLE IF EXISTS home_settings CASCADE;
DROP TABLE IF EXISTS about_settings CASCADE;
DROP TABLE IF EXISTS projects_settings CASCADE;
DROP TABLE IF EXISTS social_links CASCADE;
DROP TABLE IF EXISTS contact_messages CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS services CASCADE;
DROP TABLE IF EXISTS site_settings CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Drop types and functions if they exist
DROP TYPE IF EXISTS review_status CASCADE;
DROP TYPE IF EXISTS theme_mode CASCADE;
DROP FUNCTION IF EXISTS update_updated_at_column CASCADE;

-- ============================================================
-- ENUMS
-- ============================================================
CREATE TYPE review_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE theme_mode AS ENUM ('system', 'light', 'dark');

-- ============================================================
-- PROFILES TABLE
-- ============================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL DEFAULT 'Muhammad Hamza',
  title TEXT NOT NULL DEFAULT 'AI Engineer | Machine Learning Engineer | Full Stack Developer | RAG & LLM Specialist',
  email TEXT NOT NULL DEFAULT 'hamzacodeflix@gmail.com',
  phone TEXT DEFAULT '+92 336 5737384',
  country TEXT DEFAULT 'Pakistan',
  bio_short TEXT NOT NULL DEFAULT 'Building intelligent AI systems, modern web applications, and scalable automation solutions.',
  bio_long TEXT NOT NULL DEFAULT 'Muhammad Hamza is a passionate BS Artificial Intelligence student from Pakistan with expertise in AI engineering, machine learning, RAG systems, LLM applications, full stack development, and deployment-ready software solutions.',
  profile_image_url TEXT,
  about_image_url TEXT,
  cv_url TEXT,
  cv_filename TEXT,
  cv_updated_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SITE SETTINGS (BRAND + THEME + SEO)
-- ============================================================
CREATE TABLE site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  site_title TEXT DEFAULT 'HamzaCodeFlix',
  brand_tagline TEXT DEFAULT 'Innovate. Build. Scale.',
  meta_description TEXT DEFAULT 'Muhammad Hamza — AI Engineer from Pakistan specializing in Machine Learning, RAG systems, LLM applications, and Full Stack Development.',
  keywords TEXT DEFAULT 'AI Engineer, Machine Learning, RAG, LLM, Full Stack Developer, Pakistan, Python, FastAPI, React',
  logo_url TEXT,
  favicon_url TEXT,
  theme theme_mode DEFAULT 'dark',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- HOME SETTINGS
-- ============================================================
CREATE TABLE home_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hero_overline TEXT DEFAULT 'Hello, I''m',
  hero_headline TEXT DEFAULT 'Muhammad Hamza',
  hero_highlight TEXT DEFAULT 'Hamza',
  hero_subheadline TEXT DEFAULT 'AI Engineer | Machine Learning Engineer | Full Stack Developer',
  hero_description TEXT DEFAULT 'Building intelligent AI systems, modern web applications, and scalable automation solutions.',
  hero_image_url TEXT,
  cta_primary_label TEXT DEFAULT 'Hire Me',
  cta_primary_link TEXT DEFAULT 'mailto:hamzacodeflix@gmail.com',
  cta_secondary_label TEXT DEFAULT 'Download CV',
  cta_secondary_link TEXT DEFAULT '/resume',
  show_stats BOOLEAN DEFAULT TRUE,
  show_services BOOLEAN DEFAULT TRUE,
  show_projects BOOLEAN DEFAULT TRUE,
  show_reviews BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE home_typewriter_titles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE home_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  label TEXT NOT NULL,
  value INTEGER NOT NULL DEFAULT 0,
  suffix TEXT DEFAULT '',
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ABOUT SETTINGS
-- ============================================================
CREATE TABLE about_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hero_overline TEXT DEFAULT 'Get To Know Me',
  hero_title TEXT DEFAULT 'About Me',
  hero_description TEXT DEFAULT 'A passionate AI engineer dedicated to building intelligent systems and modern web applications.',
  about_heading TEXT DEFAULT 'AI Engineer & Developer',
  about_paragraph_1 TEXT DEFAULT 'Muhammad Hamza is a passionate BS Artificial Intelligence student at Barani Institute of Information and Technology (2024 – Present) from Pakistan with expertise in AI engineering, machine learning, RAG systems, LLM applications, full stack development, and deployment-ready software solutions.',
  about_paragraph_2 TEXT DEFAULT 'With hands-on experience in TensorFlow, PyTorch, LangChain, and modern web frameworks, I build end-to-end solutions that bridge cutting-edge AI research with practical applications.',
  about_paragraph_3 TEXT DEFAULT 'My mission is to leverage artificial intelligence to solve real-world problems, create intelligent automation, and deliver scalable software products that make a difference.',
  about_image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PROJECTS PAGE SETTINGS
-- ============================================================
CREATE TABLE projects_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hero_overline TEXT DEFAULT 'Portfolio',
  hero_title TEXT DEFAULT 'My Projects',
  hero_description TEXT DEFAULT 'A showcase of real-world applications in AI, machine learning, and full-stack development.',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SERVICES TABLE
-- ============================================================
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT DEFAULT 'Code2',
  order_index INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PROJECTS TABLE
-- ============================================================
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  technologies TEXT[] DEFAULT '{}',
  github_url TEXT,
  live_url TEXT,
  image_url TEXT,
  featured BOOLEAN DEFAULT FALSE,
  category TEXT DEFAULT 'Full Stack',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- REVIEWS TABLE (PUBLIC SUBMISSION + ADMIN MODERATION)
-- ============================================================
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  role TEXT,
  company TEXT,
  email TEXT,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  content TEXT NOT NULL,
  avatar_url TEXT,
  status review_status NOT NULL DEFAULT 'pending',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CONTACT MESSAGES TABLE
-- ============================================================
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SOCIAL LINKS TABLE
-- ============================================================
CREATE TABLE social_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  platform TEXT NOT NULL UNIQUE,
  url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SEED DATA
-- ============================================================

-- Profile
INSERT INTO profiles (full_name, title, email, phone, country, bio_short, bio_long)
VALUES (
  'Muhammad Hamza',
  'AI Engineer | Machine Learning Engineer | Full Stack Developer | RAG & LLM Specialist',
  'hamzacodeflix@gmail.com',
  '+92 336 5737384',
  'Pakistan',
  'Building intelligent AI systems, modern web applications, and scalable automation solutions.',
  'Muhammad Hamza is a passionate BS Artificial Intelligence student at Barani Institute of Information and Technology (2024 – Present) from Pakistan with expertise in AI engineering, machine learning, RAG systems, LLM applications, full stack development, and deployment-ready software solutions.'
);

-- Site Settings
INSERT INTO site_settings (site_title, brand_tagline, meta_description, keywords, theme)
VALUES (
  'HamzaCodeFlix',
  'Innovate. Build. Scale.',
  'Muhammad Hamza — AI Engineer from Pakistan specializing in Machine Learning, RAG systems, LLM applications, and Full Stack Development.',
  'AI Engineer, Machine Learning, RAG, LLM, Full Stack Developer, Pakistan, Python, FastAPI, React',
  'dark'
);

-- Home Settings
INSERT INTO home_settings (hero_overline, hero_headline, hero_highlight, hero_subheadline, hero_description)
VALUES (
  'Hello, I''m',
  'Muhammad Hamza',
  'Hamza',
  'AI Engineer | Machine Learning Engineer | Full Stack Developer',
  'Building intelligent AI systems, modern web applications, and scalable automation solutions.'
);

-- Typewriter Titles
INSERT INTO home_typewriter_titles (title, order_index) VALUES
  ('AI Engineer', 1),
  ('Machine Learning Engineer', 2),
  ('Full Stack Developer', 3),
  ('RAG & LLM Specialist', 4);

-- Stats
INSERT INTO home_stats (label, value, suffix, order_index) VALUES
  ('Projects Completed', 50, '+', 1),
  ('AI Models Built', 20, '+', 2),
  ('Client Satisfaction', 100, '%', 3),
  ('Years Experience', 3, '+', 4);

-- About Settings
INSERT INTO about_settings (hero_overline, hero_title, hero_description, about_heading, about_paragraph_1, about_paragraph_2, about_paragraph_3)
VALUES (
  'Get To Know Me',
  'About Me',
  'A passionate AI engineer dedicated to building intelligent systems and modern web applications.',
  'AI Engineer & Developer',
  'Muhammad Hamza is a passionate BS Artificial Intelligence student at Barani Institute of Information and Technology (2024 – Present) from Pakistan with expertise in AI engineering, machine learning, RAG systems, LLM applications, full stack development, and deployment-ready software solutions.',
  'With hands-on experience in TensorFlow, PyTorch, LangChain, and modern web frameworks, I build end-to-end solutions that bridge cutting-edge AI research with practical applications.',
  'My mission is to leverage artificial intelligence to solve real-world problems, create intelligent automation, and deliver scalable software products that make a difference.'
);

-- Projects Page Settings
INSERT INTO projects_settings (hero_overline, hero_title, hero_description)
VALUES (
  'Portfolio',
  'My Projects',
  'A showcase of real-world applications in AI, machine learning, and full-stack development.'
);

-- Services
INSERT INTO services (title, description, icon, order_index, is_featured) VALUES
  ('AI Agent Development', 'Build autonomous AI agents that can perform complex tasks, make decisions, and interact with users intelligently using LLMs and custom workflows.', 'Bot', 1, TRUE),
  ('RAG Systems Development', 'Create Retrieval-Augmented Generation systems that combine vector databases with LLMs for accurate, context-aware responses.', 'Database', 2, TRUE),
  ('LLM Integration', 'Integrate Large Language Models into your applications with custom prompting, fine-tuning, and optimization for your specific use case.', 'Brain', 3, TRUE),
  ('Machine Learning Solutions', 'End-to-end ML solutions from data preprocessing to model deployment, including predictive analytics and classification systems.', 'BarChart3', 4, TRUE),
  ('Full Stack Web Development', 'Modern, responsive web applications built with React, Tailwind CSS, and robust backend APIs for seamless user experiences.', 'Code2', 5, FALSE),
  ('FastAPI Backend Development', 'High-performance Python backends with FastAPI, including authentication, database integration, and API documentation.', 'Server', 6, FALSE);

-- Social Links
INSERT INTO social_links (platform, url) VALUES
  ('GitHub', 'https://github.com/HamzaCodeFlix'),
  ('LinkedIn', 'https://linkedin.com/in/muhammadhamzacoder'),
  ('YouTube', 'https://youtube.com/@HamzaCodeFlix'),
  ('Instagram', 'https://instagram.com/hamzacodeflix'),
  ('WhatsApp', 'https://wa.me/923365737384');

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE home_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE home_typewriter_titles ENABLE ROW LEVEL SECURITY;
ALTER TABLE home_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;

-- Profiles: public read, admin write
CREATE POLICY "profiles_public_read" ON profiles FOR SELECT USING (true);
CREATE POLICY "profiles_admin_write" ON profiles FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Site settings: public read, admin write
CREATE POLICY "site_settings_public_read" ON site_settings FOR SELECT USING (true);
CREATE POLICY "site_settings_admin_write" ON site_settings FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Home settings: public read, admin write
CREATE POLICY "home_settings_public_read" ON home_settings FOR SELECT USING (true);
CREATE POLICY "home_settings_admin_write" ON home_settings FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Home typewriter titles: public read, admin write
CREATE POLICY "home_titles_public_read" ON home_typewriter_titles FOR SELECT USING (true);
CREATE POLICY "home_titles_admin_write" ON home_typewriter_titles FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Home stats: public read, admin write
CREATE POLICY "home_stats_public_read" ON home_stats FOR SELECT USING (true);
CREATE POLICY "home_stats_admin_write" ON home_stats FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- About settings: public read, admin write
CREATE POLICY "about_settings_public_read" ON about_settings FOR SELECT USING (true);
CREATE POLICY "about_settings_admin_write" ON about_settings FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Projects settings: public read, admin write
CREATE POLICY "projects_settings_public_read" ON projects_settings FOR SELECT USING (true);
CREATE POLICY "projects_settings_admin_write" ON projects_settings FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Services: public read, admin write
CREATE POLICY "services_public_read" ON services FOR SELECT USING (true);
CREATE POLICY "services_admin_write" ON services FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Projects: public read, admin write
CREATE POLICY "projects_public_read" ON projects FOR SELECT USING (true);
CREATE POLICY "projects_admin_write" ON projects FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Reviews: public can read approved only + public can insert, admin can do everything
CREATE POLICY "reviews_public_read_approved" ON reviews FOR SELECT USING (status = 'approved');
CREATE POLICY "reviews_public_insert" ON reviews FOR INSERT WITH CHECK (status = 'pending' AND is_featured = false);
CREATE POLICY "reviews_admin_all" ON reviews FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Contact messages: public can insert, admin can do everything
CREATE POLICY "messages_public_insert" ON contact_messages FOR INSERT WITH CHECK (is_read = false);
CREATE POLICY "messages_admin_all" ON contact_messages FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Social links: public read, admin write
CREATE POLICY "social_links_public_read" ON social_links FOR SELECT USING (true);
CREATE POLICY "social_links_admin_write" ON social_links FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- ============================================================
-- AUTO-UPDATE TRIGGERS
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON site_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_home_settings_updated_at BEFORE UPDATE ON home_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_about_settings_updated_at BEFORE UPDATE ON about_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_settings_updated_at BEFORE UPDATE ON projects_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- STORAGE BUCKETS (CREATE MANUALLY IN SUPABASE DASHBOARD)
-- ============================================================
-- Go to Supabase Dashboard → Storage → New Bucket
-- Create each bucket as PUBLIC:
-- 1. "avatars"    — profile photos, home images, about images
-- 2. "cvs"        — CV / resume PDF files
-- 3. "projects"   — project screenshots / images
-- 4. "brandlogo"  — brand logo and favicon images
-- 5. "reviews"    — optional review avatars (if you choose to upload)
--
-- For each bucket, add this RLS policy in Storage → Policies:
--   - Allow public SELECT (read)
--   - Allow authenticated INSERT, UPDATE, DELETE (write)
-- ============================================================




















-- ============================================================
-- SECURITY UPGRADE FOR HAMZA PORTFOLIO
-- Run this AFTER your existing schema.
-- This script restricts all admin access to ONE email only:
-- hamzacodeflix@gmail.com
-- ============================================================

-- ------------------------------------------------------------
-- 1. HELPER FUNCTION: TRUE ONLY FOR YOUR ADMIN ACCOUNT
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
AS $$
  SELECT auth.jwt()->>'email' = 'hamzacodeflix@gmail.com';
$$;

-- ------------------------------------------------------------
-- 2. DROP EXISTING ADMIN WRITE POLICIES
-- ------------------------------------------------------------

-- Content tables
DROP POLICY IF EXISTS "profiles_admin_write" ON profiles;
DROP POLICY IF EXISTS "site_settings_admin_write" ON site_settings;
DROP POLICY IF EXISTS "home_settings_admin_write" ON home_settings;
DROP POLICY IF EXISTS "home_titles_admin_write" ON home_typewriter_titles;
DROP POLICY IF EXISTS "home_stats_admin_write" ON home_stats;
DROP POLICY IF EXISTS "about_settings_admin_write" ON about_settings;
DROP POLICY IF EXISTS "projects_settings_admin_write" ON projects_settings;
DROP POLICY IF EXISTS "services_admin_write" ON services;
DROP POLICY IF EXISTS "projects_admin_write" ON projects;
DROP POLICY IF EXISTS "reviews_admin_all" ON reviews;
DROP POLICY IF EXISTS "messages_admin_all" ON contact_messages;
DROP POLICY IF EXISTS "social_links_admin_write" ON social_links;

-- ------------------------------------------------------------
-- 3. RECREATE ADMIN-ONLY POLICIES
-- ------------------------------------------------------------

-- Profiles
CREATE POLICY "profiles_admin_write"
ON profiles
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Site Settings
CREATE POLICY "site_settings_admin_write"
ON site_settings
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Home Settings
CREATE POLICY "home_settings_admin_write"
ON home_settings
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Home Typewriter Titles
CREATE POLICY "home_titles_admin_write"
ON home_typewriter_titles
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Home Stats
CREATE POLICY "home_stats_admin_write"
ON home_stats
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- About Settings
CREATE POLICY "about_settings_admin_write"
ON about_settings
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Projects Settings
CREATE POLICY "projects_settings_admin_write"
ON projects_settings
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Services
CREATE POLICY "services_admin_write"
ON services
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Projects
CREATE POLICY "projects_admin_write"
ON projects
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Reviews
CREATE POLICY "reviews_admin_all"
ON reviews
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Contact Messages
CREATE POLICY "messages_admin_all"
ON contact_messages
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Social Links
CREATE POLICY "social_links_admin_write"
ON social_links
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- ------------------------------------------------------------
-- 4. PERFORMANCE INDEXES
-- ------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_projects_featured
ON projects(featured);

CREATE INDEX IF NOT EXISTS idx_reviews_status
ON reviews(status);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
ON contact_messages(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_services_order_index
ON services(order_index);

CREATE INDEX IF NOT EXISTS idx_home_titles_order_index
ON home_typewriter_titles(order_index);

CREATE INDEX IF NOT EXISTS idx_home_stats_order_index
ON home_stats(order_index);

-- ------------------------------------------------------------
-- 5. CREATE STORAGE BUCKETS AUTOMATICALLY
-- ------------------------------------------------------------

INSERT INTO storage.buckets (id, name, public)
VALUES
  ('avatars', 'avatars', true),
  ('cvs', 'cvs', true),
  ('projects', 'projects', true),
  ('brandlogo', 'brandlogo', true)
ON CONFLICT (id) DO NOTHING;

-- ------------------------------------------------------------
-- 6. STORAGE POLICIES
-- Public can view files.
-- Only your admin account can upload/update/delete.
-- ------------------------------------------------------------

-- AVATARS
CREATE POLICY "avatars_public_read"
ON storage.objects
FOR SELECT
USING (bucket_id = 'avatars');

CREATE POLICY "avatars_admin_write"
ON storage.objects
FOR ALL
USING (
  bucket_id = 'avatars'
  AND public.is_admin()
)
WITH CHECK (
  bucket_id = 'avatars'
  AND public.is_admin()
);

-- CVS
CREATE POLICY "cvs_public_read"
ON storage.objects
FOR SELECT
USING (bucket_id = 'cvs');

CREATE POLICY "cvs_admin_write"
ON storage.objects
FOR ALL
USING (
  bucket_id = 'cvs'
  AND public.is_admin()
)
WITH CHECK (
  bucket_id = 'cvs'
  AND public.is_admin()
);

-- PROJECTS
CREATE POLICY "projects_public_read"
ON storage.objects
FOR SELECT
USING (bucket_id = 'projects');

CREATE POLICY "projects_admin_write"
ON storage.objects
FOR ALL
USING (
  bucket_id = 'projects'
  AND public.is_admin()
)
WITH CHECK (
  bucket_id = 'projects'
  AND public.is_admin()
);

-- BRANDLOGO
CREATE POLICY "brandlogo_public_read"
ON storage.objects
FOR SELECT
USING (bucket_id = 'brandlogo');

CREATE POLICY "brandlogo_admin_write"
ON storage.objects
FOR ALL
USING (
  bucket_id = 'brandlogo'
  AND public.is_admin()
)
WITH CHECK (
  bucket_id = 'brandlogo'
  AND public.is_admin()
);

-- ------------------------------------------------------------
-- 7. OPTIONAL: REVIEWS AVATAR BUCKET
-- ------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES ('reviews', 'reviews', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "reviews_bucket_public_read"
ON storage.objects
FOR SELECT
USING (bucket_id = 'reviews');

CREATE POLICY "reviews_bucket_admin_write"
ON storage.objects
FOR ALL
USING (
  bucket_id = 'reviews'
  AND public.is_admin()
)
WITH CHECK (
  bucket_id = 'reviews'
  AND public.is_admin()
);

-- ------------------------------------------------------------
-- 8. VERIFY ADMIN EMAIL
-- ------------------------------------------------------------
-- IMPORTANT:
-- Create this exact user in Supabase Auth:
-- Email: hamzacodeflix@gmail.com
-- Password: your strong password
--
-- Only this email will be allowed to:
-- - Access admin dashboard
-- - Update content
-- - Upload/delete files
-- - Read contact messages
-- - Approve reviews

-- ------------------------------------------------------------
-- 9. OPTIONAL: ENABLE MFA IN SUPABASE DASHBOARD
-- ------------------------------------------------------------
-- Authentication → Settings → Multi-Factor Authentication
-- Enable TOTP for stronger security.

-- ============================================================
-- SECURITY UPGRADE COMPLETE
-- ============================================================