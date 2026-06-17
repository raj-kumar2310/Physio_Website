# Regain Wellness Physiotherapy Center

## 🏥 About
A modern, responsive website for **Regain Wellness Physiotherapy Center** located in Coimbatore, India.

## 🛠️ Tech Stack
- **React 18** + **Vite** - Fast development & build
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Supabase** - Backend & database
- **React Router v6** - Client-side routing
- **React Hook Form** + **Zod** - Form management & validation
- **React Hot Toast** - Notifications
- **React Icons** - Icon library

## 🎨 Design System
- **Primary (Teal)**: `#0A6B6B`
- **Secondary (Orange)**: `#FF6B35`
- **Accent (Cream)**: `#F5F5DC`

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd regain-wellness-physio

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Start dev server
npm run dev
```

The app will be available at **http://localhost:3000**

## 📁 Project Structure

```
src/
├── components/
│   ├── common/       # Header, Footer, Navigation, MobileMenu
│   ├── sections/     # Hero, ServiceCard, TestimonialCarousel, CTASection
│   └── ui/           # Button, Card, Modal (reusable primitives)
├── pages/            # All route pages
├── hooks/            # Custom React hooks
├── utils/            # Supabase client, constants, formatters
└── styles/           # Global CSS
```

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server at port 3000 |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🗄️ Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Copy your `Project URL` and `anon/public` key
3. Add to `.env.local`:
   ```
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

## 📱 Pages
- `/` - Home (Hero, Services overview, Testimonials, CTA)
- `/services` - All physiotherapy services
- `/about` - About the clinic & team
- `/blog` - Health tips & articles
- `/blog/:slug` - Individual blog post
- `/contact` - Contact form & map
- `/booking` - Appointment booking
- `*` - 404 Not Found

## 📞 Contact
- **Phone**: +91-87654-32100
- **Email**: info@regainwellness.com
- **Location**: Coimbatore, Tamil Nadu, India
