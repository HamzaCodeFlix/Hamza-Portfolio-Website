# Hamza Portfolio - Premium AI Engineer & Full Stack Developer Portfolio

A production-ready, premium portfolio website for Muhammad Hamza - AI Engineer, Machine Learning Engineer, and Full Stack Developer.

## Features

- **3D Animated Landing Page** with Three.js particle background
- **Responsive Design** for all devices (mobile, tablet, laptop, desktop)
- **7 Pages**: Home, About, Services, Projects, Resume, Contact, Admin Dashboard
- **Secure Authentication** with Supabase Auth
- **Admin Dashboard** for managing content
- **Contact Form** with database storage
- **SEO Optimized** with meta tags, Open Graph, structured data
- **Dark Theme** with glassmorphism design
- **Smooth Animations** with Framer Motion and GSAP
- **Performance Optimized** with code splitting and lazy loading

## Tech Stack

### Frontend
- React.js 18 + Vite
- Tailwind CSS
- Framer Motion
- Three.js / React Three Fiber
- Lucide Icons

### Backend
- Supabase (PostgreSQL, Auth, Storage)
- EmailJS (Email notifications)

### Hosting
- Netlify (Free tier)

## Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd Hamza-Portfolio-Website
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase credentials:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Setup Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to SQL Editor and run the contents of `supabase/schema.sql`
4. Create storage buckets: `avatars`, `cvs`, `projects`
5. Set storage bucket policies to public
6. Create an admin user in Authentication → Users

### 4. Run Development Server

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

## Deployment to Netlify

### Method 1: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod --dir=dist
```

### Method 2: GitHub + Netlify (Recommended)

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com) and create an account
3. Click "Add new site" → "Import an existing project"
4. Select your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add environment variables in Site Settings → Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Click Deploy

### Method 3: Drag & Drop

1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist` folder to the deploy area

## Supabase Connection

If Supabase is not connected, the admin dashboard and contact form will show a connection error.
Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in your `.env` file to enable all features.

## Admin Dashboard

Access at `/admin`

Log in using the Supabase Auth user you created for this project (Authentication → Users).

Features:
- Update profile information
- Manage projects (add/edit/delete)
- Manage services
- View contact messages
- Manage testimonials
- Update social links
- Update SEO settings

## Project Structure

```
hamza-portfolio/
├── public/                 # Static assets
├── src/
│   ├── admin/             # Admin dashboard pages
│   ├── components/        # Reusable components
│   ├── context/           # React context (Auth)
│   ├── lib/               # Utilities (Supabase, SEO)
│   ├── pages/             # Public pages
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── supabase/
│   └── schema.sql         # Database schema
├── netlify.toml           # Netlify config
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Customization

### Update Personal Information
1. Edit `src/lib/seo.js` - siteConfig object
2. Edit profile in Admin Dashboard
3. Update social links in Admin Dashboard

### Add Projects
1. Log in to Admin Dashboard
2. Go to Projects tab
3. Click "Add Project"

### Change Colors
Edit `tailwind.config.js`:
- Primary: Blue/Purple gradient
- Accent: Cyan
- Background: Dark with glass effects

## SEO

The site includes:
- Dynamic meta tags per page
- Open Graph tags
- Twitter Cards
- JSON-LD structured data (Person + ProfessionalService)
- Sitemap.xml
- Robots.txt
- Canonical URLs

## Security

- Row Level Security (RLS) enabled on all tables
- Protected admin routes
- Input validation on contact form
- XSS prevention via React escaping
- Secure file upload validation
- Environment variables for secrets

## Performance

- Code splitting via Vite
- Lazy loading images
- Optimized bundle size
- Three.js canvas only on homepage
- Lighthouse score target: 95+

## License

MIT License - feel free to use and modify.

## Support

For issues or questions:
- GitHub: https://github.com/HamzaCodeFlix
- Email: hamzacodeflix@gmail.com
- WhatsApp: +92 336 5737384
