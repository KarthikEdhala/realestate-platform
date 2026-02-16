# NestWell — Real Estate Platform

A modern, full-stack real estate platform built with **Next.js 16**, **Sanity CMS**, **Clerk Authentication**, and **Mapbox**. Browse properties, save favorites, connect with agents, and manage listings — all in a responsive, beautifully designed interface.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Seed the Database](#seed-the-database)
  - [Run the Dev Server](#run-the-dev-server)
- [Scripts](#scripts)
- [Architecture](#architecture)
- [Deployment](#deployment)
- [License](#license)

---

## Features

- **Property Search & Discovery** — Browse listings with advanced filters (price, beds, baths, property type, city, square footage, year built, and more). Toggle between grid and map views.
- **Interactive Map** — Mapbox-powered map with property markers, price labels, and popups.
- **Property Detail Pages** — Image gallery, stats, amenities list, location map, and agent contact card.
- **User Authentication** — Sign up / sign in via Clerk with protected routes and middleware-based access control.
- **User Onboarding** — Guided onboarding flow for new users, synced to both Clerk and Sanity.
- **Save Properties** — Authenticated users can save/unsave listings and manage their collection.
- **Profile Management** — Edit name, phone, and other profile details.
- **Agent Subscriptions** — Clerk-powered pricing table for agent plans.
- **Lead Management** — Buyers can contact agents through property pages; agents can track and update lead status.
- **Sanity Studio** — Embedded CMS at `/studio` for managing all content (properties, agents, users, leads, amenities).
- **Real-time Content** — Live queries via `next-sanity` keep content up to date without full page reloads.
- **Responsive Design** — Earth-tone design system with light/dark mode, built on Tailwind CSS 4 and shadcn/ui.

---

## Tech Stack

| Layer            | Technology                                    |
| ---------------- | --------------------------------------------- |
| Framework        | [Next.js 16](https://nextjs.org) (App Router) |
| Language         | TypeScript 5                                  |
| Authentication   | [Clerk](https://clerk.com)                    |
| CMS              | [Sanity](https://sanity.io) (GROQ + Studio)   |
| Maps             | [Mapbox GL JS](https://mapbox.com) via react-map-gl |
| Styling          | Tailwind CSS 4, [shadcn/ui](https://ui.shadcn.com), tw-animate-css |
| Forms            | React Hook Form + Zod validation              |
| Icons            | Lucide React                                  |
| Notifications    | Sonner                                        |
| Linting          | [Biome](https://biomejs.dev)                  |
| React            | React 19 (with React Compiler)                |

---

## Project Structure

```
├── app/
│   ├── (main)/                 # Public & protected routes
│   │   ├── page.tsx            # Homepage (hero, featured, CTA)
│   │   ├── layout.tsx          # Navbar + Footer wrapper
│   │   ├── properties/         # Browse & detail pages
│   │   ├── saved/              # Saved properties (protected)
│   │   ├── profile/            # User profile (protected)
│   │   ├── onboarding/         # New-user onboarding (protected)
│   │   ├── pricing/            # Agent subscription pricing
│   │   └── sign-in/            # Clerk sign-in
│   ├── studio/                 # Embedded Sanity Studio (/studio)
│   ├── layout.tsx              # Root layout (ClerkProvider, themes)
│   └── globals.css             # Design tokens & global styles
├── actions/                    # Server Actions
│   ├── users.ts                # Onboarding, profile, saved listings
│   └── leads.ts                # Lead creation & status updates
├── components/
│   ├── layout/                 # Navbar, Footer, DashboardSidebar
│   ├── property/               # PropertyCard, Grid, Filters, Gallery
│   ├── map/                    # MapView + dynamic import wrapper
│   ├── forms/                  # OnboardingForm, ProfileForm
│   └── ui/                     # shadcn/ui primitives
├── lib/
│   ├── sanity/                 # Client, queries, image builder, live
│   ├── utils.ts                # cn() helper
│   └── style.ts                # Color variant utilities
├── sanity/
│   ├── schemas/                # property, agent, user, lead, amenity
│   └── index.ts                # Schema export
├── scripts/
│   ├── seed.ts                 # Database seeder
│   └── data/                   # Sample JSON data
├── types/                      # Shared TypeScript types
├── middleware.ts                # Clerk route protection
├── sanity.config.ts            # Sanity Studio configuration
└── sanity.cli.ts               # Sanity CLI configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm**, **yarn**, **pnpm**, or **bun**
- A [Clerk](https://clerk.com) account (free tier works)
- A [Sanity](https://sanity.io) project (free tier works)
- A [Mapbox](https://mapbox.com) access token (free tier works)

### Installation

```bash
git clone https://github.com/<your-username>/realestate-platform.git
cd realestate-platform
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=sk...          # Read+Write token for mutations
SANITY_API_READ_TOKEN=sk...     # Read token for live queries

# Mapbox
NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ...
```

> **Where to get these:**
>
> - **Clerk** — [dashboard.clerk.com](https://dashboard.clerk.com) → API Keys
> - **Sanity** — [sanity.io/manage](https://sanity.io/manage) → Project → API → Tokens
> - **Mapbox** — [account.mapbox.com](https://account.mapbox.com) → Access tokens

### Seed the Database

Populate Sanity with sample properties, agents, users, and amenities:

```bash
npx tsx scripts/seed.ts
```

To clean existing seed data before re-seeding:

```bash
npx tsx scripts/seed.ts --clean
```

### Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app and [http://localhost:3000/studio](http://localhost:3000/studio) to access Sanity Studio.

---

## Scripts

| Command            | Description                          |
| ------------------ | ------------------------------------ |
| `npm run dev`      | Start the development server         |
| `npm run build`    | Create a production build            |
| `npm run start`    | Start the production server          |
| `npm run lint`     | Run Biome linter                     |
| `npm run format`   | Format code with Biome               |

---

## Architecture

### Authentication Flow

1. Users sign in via Clerk (`/sign-in`).
2. Middleware checks auth state and redirects unauthenticated users from protected routes.
3. First-time users are redirected to `/onboarding` where a Sanity `user` document is created and Clerk metadata is synced.
4. Agents subscribe via `/pricing`, unlocking dashboard routes.

### Data Flow

```
Browser ──▶ Next.js Server Components ──▶ Sanity (GROQ queries)
                  │
                  ├──▶ Server Actions ──▶ Sanity (mutations)
                  │
                  └──▶ Clerk (auth state, user metadata)
```

- **Read path** — Server Components fetch data from Sanity using GROQ queries with live subscriptions.
- **Write path** — Server Actions handle form submissions, saved listings, lead creation, and profile updates.
- **Auth** — Clerk middleware protects routes; `currentUser()` is used in Server Actions to verify identity.

### Sanity Content Model

| Document   | Purpose                                 |
| ---------- | --------------------------------------- |
| `property` | Listings with images, location, pricing |
| `agent`    | Agent profiles linked to Clerk users    |
| `user`     | Buyer/renter profiles with saved lists  |
| `lead`     | Buyer inquiries on properties           |
| `amenity`  | Reusable amenity labels and icons       |

---

## Deployment

The recommended deployment target is **Vercel**:

```bash
npx vercel
```

1. Connect your GitHub repository to [Vercel](https://vercel.com).
2. Add all environment variables from `.env.local` to the Vercel project settings.
3. Deploy — Vercel auto-detects Next.js and configures the build.

> Make sure to deploy your Sanity schema as well:
>
> ```bash
> npx sanity@latest schema deploy
> ```

---

## License

This project is private and not licensed for redistribution. See the repository owner for usage permissions.
