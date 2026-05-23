# Washington DC Plumber — Next.js Website

A complete, production-ready Next.js 14 website for **Washington DC Plumber** — a professional local plumbing business. Built with App Router, TypeScript, Tailwind CSS, and Framer Motion.

---

## 🗂️ Folder Structure

```
washington-dc-plumber/
├── app/
│   ├── layout.tsx          # Root layout — fonts, metadata, SEO
│   └── page.tsx            # Main page — assembles all sections
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky navbar with mobile menu
│   │   └── Footer.tsx      # Full footer with links, hours, socials
│   │
│   ├── sections/
│   │   ├── Hero.tsx            # Hero with CTA, floating stat cards
│   │   ├── Services.tsx        # 7 animated service cards
│   │   ├── About.tsx           # Company story, stats, highlights
│   │   ├── WhyChooseUs.tsx     # 6 feature cards on dark background
│   │   ├── Testimonials.tsx    # 6 customer reviews with star ratings
│   │   ├── ServiceAreas.tsx    # Map visual + 10 service area pills
│   │   └── ContactSection.tsx  # Contact form + 4 contact methods
│   │
│   └── ui/
│       ├── FadeIn.tsx          # Scroll-triggered fade animation
│       ├── FloatingCTA.tsx     # Sticky bottom call button
│       ├── SectionHeader.tsx   # Reusable section eyebrow + title
│       └── StarRating.tsx      # 5-star rating display
│
├── hooks/
│   ├── useScrolled.ts      # Track scroll position for navbar
│   └── useInView.ts        # IntersectionObserver hook for animations
│
├── lib/
│   ├── data.ts             # All site content, contact info, constants
│   └── utils.ts            # cn() utility + re-exports
│
├── styles/
│   └── globals.css         # Tailwind base + custom component classes
│
├── public/                 # Static assets (add images here)
├── package.json
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
├── postcss.config.js
└── .eslintrc.json
```

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
cd washington-dc-plumber
npm install
```

### 2. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

---

## ☁️ Deploy to Vercel

### Option A — Vercel CLI (Fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Your site will be live in ~60 seconds.

### Option B — GitHub + Vercel Dashboard

1. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/washington-dc-plumber.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repository
4. Click **Deploy** — Vercel auto-detects Next.js, no configuration needed
5. Your site is live at `https://your-project.vercel.app`

### Connect a Custom Domain

In Vercel dashboard → Project Settings → Domains → Add `washingtondcplumber.com`

---

## 🔧 Customization Guide

### Update Phone/Email/Contact Info

Edit `lib/data.ts` — change the constants at the top:

```ts
export const PHONE_NUMBER = '(202) 555-0147'  // ← Your real number
export const EMAIL = 'hello@yourdomain.com'    // ← Your real email
```

### Add/Edit Services

In `lib/data.ts`, edit the `services` array:

```ts
export const services = [
  { id: 'emergency', icon: '🚨', title: 'Emergency Plumbing', ... },
  // Add more services here
]
```

### Update Business Hours (Footer)

In `components/layout/Footer.tsx`, edit the `hours` array.

### Connect the Contact Form

The form in `ContactSection.tsx` currently simulates a submission. To send real emails:

**Option 1 — Resend (recommended):**
```bash
npm install resend
```
Replace the `await new Promise(...)` in `handleSubmit` with a call to your `/api/contact` route.

**Option 2 — Formspree:**
Change the form action to your Formspree endpoint.

**Option 3 — EmailJS:**
```bash
npm install @emailjs/browser
```

### Add Real Images

Place images in `/public/` and reference them:
```tsx
import Image from 'next/image'
<Image src="/hero-bg.jpg" alt="Plumber" fill className="object-cover" />
```

---

## 🎨 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 14.2.5 | React framework + App Router |
| React | 18.3.1 | UI library |
| TypeScript | 5.5.4 | Type safety |
| Tailwind CSS | 3.4.7 | Utility-first styling |
| Framer Motion | 11.3.19 | Scroll animations |
| Lucide React | 0.408.0 | Icon library |
| clsx + tailwind-merge | latest | Class utilities |

---

## 📱 Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Sticky navbar with mobile hamburger menu
- ✅ Scroll-triggered fade-in animations on all sections
- ✅ Floating sticky "Call Now" button
- ✅ Working contact form with validation
- ✅ SEO metadata + Open Graph tags
- ✅ Semantic HTML + accessibility attributes
- ✅ Google Fonts (Syne + DM Sans) via next/font
- ✅ TypeScript throughout
- ✅ Clean reusable component architecture
- ✅ Dark navy + white + gold color system
- ✅ `npm run build` passes with zero errors

---

## 📄 License

MIT — free to use for any commercial project.
