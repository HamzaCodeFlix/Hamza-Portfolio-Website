# Deployment Guide - Hamza Portfolio

## Step-by-Step Deployment to Netlify Live

### Prerequisites
- Node.js 18+ installed
- GitHub account
- Netlify account (free)
- Supabase account (free)

---

## STEP 1: Setup Supabase (Database + Auth)

### 1.1 Create Supabase Project
1. Go to https://supabase.com
2. Sign up / Log in
3. Click "New Project"
4. Choose organization, name it "hamza-portfolio"
5. Set database password (save it!)
6. Choose region closest to you (Singapore for Pakistan)
7. Click "Create new project" (takes ~2 minutes)

### 1.2 Get API Credentials
1. In your project dashboard, go to Project Settings (gear icon)
2. Click "API" in the sidebar
3. Copy:
   - **URL** (e.g., `https://abcdefgh12345678.supabase.co`)
   - **anon/public** key (starts with `eyJ...`)
4. Save these for later

### 1.3 Run Database Schema
1. In Supabase dashboard, go to "SQL Editor" (left sidebar)
2. Click "New query"
3. Copy ALL contents from `supabase/schema.sql`
4. Paste into the editor
5. Click "Run" (green button)
6. You should see success messages for all tables created

### 1.4 Setup Storage Buckets
1. Go to "Storage" in left sidebar
2. Click "New bucket"
3. Create these buckets (set Public for all):
   - `avatars` - for profile photos
   - `cvs` - for CV/resume PDFs
   - `projects` - for project screenshots
4. For each bucket, click the bucket → "Policies" tab
5. Add policy: `Allow public access` with `SELECT` for all users
6. Add policy: `Allow authenticated access` with `ALL` for authenticated users

### 1.5 Create Admin User
1. Go to "Authentication" → "Users" in left sidebar
2. Click "Add user"
3. Enter email: `hamzacodeflix@gmail.com`
4. Enter password: your own
5. Click "Create user"

---

## STEP 2: Prepare Your Code

### 2.1 Update Environment Variables
1. Open `.env` file (copy from `.env.example`)
2. Add your Supabase credentials:
   ```
   VITE_SUPABASE_URL=https://your-project-url.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
3. Save the file

### 2.2 Update Site URL
1. Open `src/lib/seo.js`
2. Change `url` in `siteConfig` to your Netlify URL:
   ```javascript
   url: 'https://your-name.netlify.app',
   ```
3. Update `sitemap.xml` and `robots.txt` in `public/` folder with your domain

### 2.3 Build Locally (Test First)
```bash
npm install
npm run build
```
If build succeeds, you're ready to deploy.

---

## STEP 3: Deploy to Netlify

### Method A: GitHub + Netlify (Recommended - Auto Deploy)

#### 3A.1 Push to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hamza-portfolio.git
git push -u origin main
```

#### 3A.2 Connect to Netlify
1. Go to https://netlify.com and sign up/log in
2. Click "Add new site" → "Import an existing project"
3. Select "GitHub" and authorize Netlify
4. Find and select your `hamza-portfolio` repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - Leave other settings default
6. Click "Deploy site"

#### 3A.3 Add Environment Variables
1. In Netlify dashboard, go to Site → Site configuration → Environment variables
2. Click "Add a variable"
3. Add:
   - Key: `VITE_SUPABASE_URL`
   - Value: your Supabase URL
4. Add another:
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: your Supabase anon key
5. Click "Save"

#### 3A.4 Redeploy
1. Go to Deploys tab
2. Click "Trigger deploy" → "Deploy site"
3. Wait 2-3 minutes for build
4. Your site is live! 🎉

### Method B: Netlify CLI (Manual)

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize (follow prompts)
netlify init
# Choose: "Create & configure a new site"
# Choose your team
# Enter site name: hamza-portfolio

# Set environment variables
netlify env:set VITE_SUPABASE_URL https://your-project.supabase.co
netlify env:set VITE_SUPABASE_ANON_KEY your-anon-key

# Deploy
npm run build
netlify deploy --prod --dir=dist
```

### Method C: Drag & Drop (Quickest Test)

```bash
npm run build
```

1. Go to https://netlify.com
2. Scroll to bottom, find "Drag and drop your site folder here"
3. Drag the `dist` folder from your project
4. Site deploys instantly (but no auto-deploy on updates)

---

## STEP 4: Configure Custom Domain (Optional)

1. In Netlify dashboard, go to Domain settings
2. Click "Add custom domain"
3. Enter your domain (e.g., `hamzacodeflix.com`)
4. Follow DNS instructions to point your domain to Netlify
5. Enable HTTPS (Netlify provides free SSL)

---

## STEP 5: Post-Deployment Checklist

- [ ] Visit your live URL
- [ ] Test all navigation links
- [ ] Test contact form submission
- [ ] Test admin login at `/admin`
- [ ] Verify mobile responsiveness
- [ ] Check page load speed
- [ ] Test social media links
- [ ] Verify SEO meta tags (use https://metatags.io)
- [ ] Test CV download button
- [ ] Verify all animations work

---

## Updating Your Site

### Content Updates via Admin Dashboard
1. Go to `your-site.netlify.app/admin`
2. Log in with admin credentials
3. Update profile, projects, services, etc.

### Code Updates
1. Make changes locally
2. Test with `npm run dev`
3. Commit and push to GitHub
4. Netlify auto-deploys (if using GitHub method)

---

## Troubleshooting

### Build Fails on Netlify
- Check build logs in Netlify → Deploys → Latest deploy
- Common issues:
  - Missing environment variables → Add in Site settings
  - Node version mismatch → Add `NODE_VERSION=18` in environment variables
  - Case sensitivity issues → Check file names match imports

### Supabase Connection Issues
- Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are correct
- Check RLS policies are enabled
- Verify tables were created in SQL Editor

### Images Not Loading
- Check storage bucket policies are set to public
- Verify image URLs are correct in database

### Admin Login Not Working
- Verify user exists in Supabase Auth → Users
- Check if RLS policies allow authenticated access
- Confirm `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set

---

## Support

- **GitHub**: https://github.com/HamzaCodeFlix
- **Email**: hamzacodeflix@gmail.com
- **WhatsApp**: +92 336 5737384
