# Sri Ayyanar Medical Store Website

A modern, responsive medical store website built with Next.js, TypeScript, and TailwindCSS.

## Features

- 🏥 **Modern Healthcare Design** - Clean, professional medical website design
- 📱 **Fully Responsive** - Mobile-first design with breakpoints for all devices
- ♿ **Accessible** - WCAG 2.1 AA compliant with ARIA labels and keyboard navigation
- ⚡ **Fast Performance** - Optimized for Core Web Vitals (LCP, FCP, CLS)
- 🎨 **Animated UI** - Smooth scroll animations and micro-interactions
- 📅 **Appointment Booking** - Online appointment scheduling system
- 📧 **Contact Form** - Working contact form with validation
- 🔍 **SEO Optimized** - Meta tags, Open Graph, and structured data

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── appointments/  # Appointment booking API
│   │   └── contact/       # Contact form API
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── layout/            # Layout components
│   │   ├── Header.tsx     # Navigation header
│   │   └── Footer.tsx     # Site footer
│   └── sections/          # Page sections
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Services.tsx
│       ├── Stats.tsx
│       ├── Team.tsx
│       ├── WhyChooseUs.tsx
│       ├── Appointment.tsx
│       ├── Testimonials.tsx
│       └── Blog.tsx
```

## Responsive Breakpoints

- **Mobile**: ≤599px
- **Tablet**: 600px - 959px
- **Laptop**: 960px - 1279px
- **Desktop**: ≥1280px

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

This project can be deployed on:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any Node.js hosting platform

## License

This project is private and proprietary to Sri Ayyanar Medical Store.
