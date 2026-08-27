# Nanobot Medical - Cardiology Landing Page & Appointment Platform

A premium, production-ready medical website combining high-end medical animation studio visuals with a functional single-doctor cardiology appointment booking platform.

## Features

- **Cinematic Hero Section** - Full-screen background video with scroll animations
- **Scroll-based Storytelling** - GSAP + Framer Motion + Lenis for premium animations
- **Cardiology Expertise Showcase** - Scientifically accurate medical visualization portfolio
- **Appointment Booking System** - Multi-step flow with real-time availability
- **WhatsApp & Email Notifications** - AiSensy + Resend integration
- **Admin Dashboard** - Complete practice management (appointments, availability, content, SEO)
- **SEO Optimized** - Dynamic sitemap, robots.txt, structured data, meta tags
- **Accessibility First** - WCAG 2.1 AA compliant, reduced motion support

## Tech Stack

- **Framework**: Next.js 15 (App Router, React 19, TypeScript)
- **Styling**: Tailwind CSS v4 with custom design system
- **Animations**: Framer Motion + GSAP/ScrollTrigger + Lenis
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Email**: Resend
- **WhatsApp**: AiSensy
- **Forms**: React Hook Form + Zod
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 20+
- Supabase account
- Resend account (for emails)
- AiSensy account (for WhatsApp)

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Fill in your credentials in .env.local

# Run development server
npm run dev
```

### Supabase Setup

1. Create a new Supabase project
2. Run the migration in `supabase/migrations/001_initial_schema.sql` in the SQL Editor
3. Run the seed data in `supabase/seed.sql` (optional, for sample data)
4. Enable Email/Password auth in Supabase Auth settings
5. Configure cookie domain for subdomain support (e.g., `.nanobotmedical.com`)

### Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server only) |
| `NEXT_PUBLIC_SITE_URL` | Production site URL |
| `AISENSY_API_KEY` | AiSensy API key |
| `AISENSY_TEMPLATE_PATIENT_CONFIRMATION` | WhatsApp template name for patient |
| `AISENSY_TEMPLATE_DOCTOR_NOTIFICATION` | WhatsApp template name for doctor |
| `RESEND_API_KEY` | Resend API key |
| `EMAIL_FROM` | Sender email address |
| `EMAIL_DOCTOR` | Doctor/admin notification email |
| `ADMIN_JWT_SECRET` | Secret for admin JWT tokens (32+ chars) |
| `ADMIN_COOKIE_DOMAIN` | Cookie domain (`.domain.com` for subdomains) |

### Admin Subdomain Setup

The admin panel is accessible at `admin.yourdomain.com`:

1. Add `admin.yourdomain.com` as a custom domain in Vercel
2. Set `ADMIN_COOKIE_DOMAIN=.yourdomain.com` in environment variables
3. Configure Supabase Auth redirect URLs to include `https://admin.yourdomain.com/**`

## Project Structure

```
src/
├── app/
│   ├── (public)/           # Public pages
│   │   ├── page.tsx        # Homepage
│   │   ├── cardiology/     # Cardiology showcase
│   │   ├── case-studies/   # Portfolio
│   │   └── book-appointment/
│   ├── (admin)/            # Protected admin routes
│   │   ├── page.tsx        # Dashboard
│   │   ├── appointments/   # Appointment management
│   │   ├── availability/   # Schedule management
│   │   ├── content/        # Content editor
│   │   └── seo/            # SEO management
│   ├── api/                # API routes
│   ├── sitemap.ts          # Dynamic sitemap
│   └── robots.ts           # Dynamic robots.txt
├── components/
│   ├── ui/                 # Base components
│   ├── layout/             # Header, Footer, AdminLayout
│   ├── animation/          # Scroll animation components
│   └── ...
├── lib/
│   ├── supabase/           # Supabase clients & queries
│   ├── animations/         # GSAP/Framer/Lenis setup
│   ├── notifications/      # WhatsApp & Email services
│   └── utils/              # Helpers
└── types/                  # TypeScript types
```

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run typecheck    # TypeScript type checking
npm run db:push      # Push Supabase migrations
npm run db:generate  # Generate Supabase types
```

## Animation Architecture

The site uses a three-layer animation system:

1. **Lenis** - Smooth scroll with inertial scrolling
2. **GSAP/ScrollTrigger** - Timeline-based scroll sequences (pinning, parallax, scrubbing)
3. **Framer Motion** - Component-level transitions and viewport reveals

All animations respect `prefers-reduced-motion` and degrade gracefully.

## Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Add all environment variables
3. Configure custom domains:
   - `nanobotmedical.com` → main deployment
   - `admin.nanobotmedical.com` → same deployment (middleware handles routing)
4. Deploy

### Supabase Production

1. Apply migrations to production database
2. Update RLS policies if needed
3. Configure storage buckets for case study media
4. Set up Supabase Auth providers

## Performance

- **Core Web Vitals Targets**: LCP < 2.5s, CLS < 0.1, INP < 200ms
- **Video Optimization**: Compressed MP4, WebM fallback, poster images
- **Image Optimization**: Next.js Image with AVIF/WebP, responsive sizes
- **Code Splitting**: Animation libraries loaded on demand
- **Caching**: Static assets cached with long TTL

## Accessibility

- Semantic HTML5 landmarks
- Keyboard navigation with visible focus states
- WCAG 2.1 AA color contrast
- `prefers-reduced-motion` support
- Screen reader optimized
- ARIA labels and descriptions

## License

Private - Nanobot Medical