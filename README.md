<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Sanity-CMS-f36458?style=for-the-badge&logo=sanity" alt="Sanity" />
  <img src="https://img.shields.io/badge/Clerk-Auth-6c47ff?style=for-the-badge&logo=clerk" alt="Clerk" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind" />
</p>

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
  - [Authentication Flow](#authentication-flow)
  - [Data Flow](#data-flow)
  - [Sanity Content Model](#sanity-content-model)
- [Agent Dashboard](#agent-dashboard)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### Public Experience

- **Property Search & Discovery** — Browse listings with advanced filters (price, beds, baths, property type, city, square footage, year built). Toggle between grid and map views.
- **Interactive Map** — Mapbox-powered map with property markers, price labels, and popups.
- **Property Detail Pages** — Image gallery, stats, amenities list, location map, and agent contact card.
- **Save Properties** — Authenticated users can save/unsave listings and manage their collection.
- **Real-time Content** — Live queries via `next-sanity` keep content up to date without full page reloads.
- **Responsive Design** — Earth-tone design system with light/dark mode, built on Tailwind CSS 4 and shadcn/ui.

### Authentication & Onboarding

- **User Authentication** — Sign up / sign in via Clerk with protected routes and middleware-based access control.
- **User Onboarding** — Guided onboarding flow for new users, synced to both Clerk and Sanity.
- **Agent Subscriptions** — Clerk-powered pricing table for agent plans.

### Agent Dashboard

- **Dashboard Overview** — At-a-glance metrics: active listings, total leads, new inquiries, and quick-action cards.
- **Listings Management** — Full CRUD for property listings with a rich form featuring multi-image upload, address autocomplete, and interactive map-based location picker.
- **Lead Management** — View and update buyer inquiry statuses directly from the dashboard.
- **Analytics** — Interactive charts and performance insights powered by Recharts.
- **Agent Profile** — Edit agent bio, specializations, phone number, and more.
- **Billing** — Manage subscription plans via the embedded Clerk pricing table.
- **Agent Onboarding** — Streamlined onboarding form for first-time agents.

### Content Management

- **Sanity Studio** — Embedded CMS at `/studio` for managing all content (properties, agents, users, leads, amenities).

---

## Tech Stack

| Layer          | Technology                                                         |
| -------------- | ------------------------------------------------------------------ |
| Framework      | [Next.js 16](https://nextjs.org) (App Router)                     |
| Language       | TypeScript 5                                                       |
| React          | React 19 (with React Compiler)                                     |
| Authentication | [Clerk](https://clerk.com)                                         |
| CMS            | [Sanity](https://sanity.io) (GROQ + Studio)                       |
| Maps           | [Mapbox GL JS](https://mapbox.com) via react-map-gl               |
| Styling        | Tailwind CSS 4, [shadcn/ui](https://ui.shadcn.com), tw-animate-css|
| Charts         | [Recharts](https://recharts.org)                                   |
| Forms          | React Hook Form + Zod validation                                   |
| File Upload    | react-dropzone                                                     |
| Drag & Drop    | @hello-pangea/dnd                                                  |
| Icons          | Lucide React                                                       |
| Notifications  | Sonner                                                             |
| Linting        | [Biome](https://biomejs.dev)                                       |

---

## Project Structure

```
realestate-platform/
├── actions/                       # Server Actions
│   ├── agents.ts                  #   Agent CRUD, onboarding, profile
│   ├── leads.ts                   #   Lead creation & status updates
│   ├── properties.ts              #   Property CRUD with image upload
│   └── users.ts                   #   User onboarding, profile, saved listings
│
├── app/
│   ├── (main)/                    # Public & protected routes
│   │   ├── page.tsx               #   Homepage (hero, featured, CTA)
│   │   ├── layout.tsx             #   Navbar + Footer wrapper
│   │   ├── properties/            #   Browse & detail pages
│   │   ├── saved/                 #   Saved properties (protected)
│   │   ├── profile/               #   User profile (protected)
│   │   ├── onboarding/            #   New-user onboarding (protected)
│   │   ├── pricing/               #   Agent subscription pricing
│   │   └── sign-in/               #   Clerk sign-in
│   │
│   ├── (dashboard)/               # Agent dashboard (protected)
│   │   ├── layout.tsx             #   Sidebar + main content wrapper
│   │   └── dashboard/
│   │       ├── page.tsx           #   Overview with metrics & quick actions
│   │       ├── analytics/         #   Charts & performance insights
│   │       ├── leads/             #   Buyer inquiries management
│   │       ├── listings/          #   Listings CRUD (browse, new, edit)
│   │       ├── billing/           #   Subscription management
│   │       ├── profile/           #   Agent profile editing
│   │       └── onboarding/        #   First-time agent setup
│   │
│   ├── studio/                    # Embedded Sanity Studio (/studio)
│   ├── layout.tsx                 # Root layout (ClerkProvider, themes)
│   └── globals.css                # Design tokens & global styles
│
├── components/
│   ├── dashboard/                 # Dashboard-specific components
│   │   ├── LeadStatusSelect.tsx   #   Inline lead status updater
│   │   ├── ListingStatusSelect.tsx#   Listing status toggler
│   │   └── DeleteListingButton.tsx#   Listing deletion with confirmation
│   ├── forms/                     # Form components
│   │   ├── ListingForm.tsx        #   Rich property listing form
│   │   ├── ImageUpload.tsx        #   Drag-and-drop image uploader
│   │   ├── AddressAutocomplete.tsx#   Mapbox-powered address search
│   │   ├── LocationPicker.tsx     #   Interactive map coordinate picker
│   │   ├── AgentOnboardingForm.tsx#   Agent onboarding wizard
│   │   ├── AgentProfileForm.tsx   #   Agent profile editor
│   │   ├── OnboardingForm.tsx     #   User onboarding form
│   │   └── ProfileForm.tsx        #   User profile form
│   ├── layout/                    # Layout components
│   │   ├── Navbar.tsx             #   Navigation bar
│   │   ├── Footer.tsx             #   Footer
│   │   └── DashboardSidebar.tsx   #   Dashboard sidebar navigation
│   ├── property/                  # Property display components
│   │   ├── PropertyCard.tsx       #   Listing card
│   │   ├── PropertyGrid.tsx       #   Grid layout
│   │   ├── PropertyFilters.tsx    #   Search & filter panel
│   │   └── PropertyGallery.tsx    #   Image gallery
│   ├── map/                       # Map components
│   │   └── MapView.tsx            #   Mapbox map with markers
│   └── ui/                        # shadcn/ui primitives
│       ├── button.tsx, card.tsx, dialog.tsx, ...
│       ├── dropdown-menu.tsx      #   Dropdown menu
│       ├── table.tsx              #   Data table
│       ├── textarea.tsx           #   Textarea input
│       └── section-header.tsx     #   Reusable section header
│
├── lib/
│   ├── sanity/                    # Sanity utilities
│   │   ├── client.ts              #   Sanity client configuration
│   │   ├── queries.ts             #   GROQ query definitions
│   │   ├── image.ts               #   Image URL builder
│   │   ├── live.ts                #   Live query subscriptions
│   │   └── upload.ts              #   Asset upload helper
│   ├── utils.ts                   # cn() helper
│   └── style.ts                   # Color variant utilities
│
├── sanity/
│   ├── schemas/                   # Sanity schema definitions
│   │   ├── property.ts, agent.ts, user.ts, lead.ts, amenity.ts
│   │   └── index.ts               #   Schema barrel export
│   └── index.ts
│
├── scripts/
│   ├── seed.ts                    # Database seeder
│   └── data/                      # Sample JSON data
│
├── types/                         # Shared TypeScript types
├── middleware.ts                   # Clerk route protection
├── sanity.config.ts               # Sanity Studio configuration
├── sanity.cli.ts                  # Sanity CLI configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── next.config.ts                 # Next.js configuration
└── package.json
```

---

## Getting Started

### Prerequisites

| Requirement                          | Minimum Version |
| ------------------------------------ | --------------- |
| [Node.js](https://nodejs.org)        | 18.17+          |
| npm / yarn / pnpm / bun             | Latest          |
| [Clerk](https://clerk.com) account   | Free tier       |
| [Sanity](https://sanity.io) project  | Free tier       |
| [Mapbox](https://mapbox.com) token   | Free tier       |

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/realestate-platform.git

# Navigate to the project directory
cd realestate-platform

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file in the project root with the following variables:

```env
# ─── Clerk Authentication ──────────────────────────────
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# ─── Sanity CMS ────────────────────────────────────────
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=sk...             # Read+Write token (for mutations)
SANITY_API_READ_TOKEN=sk...        # Read-only token (for live queries)

# ─── Mapbox ────────────────────────────────────────────
NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ...
```

<details>
<summary><strong>Where to get these keys</strong></summary>

| Service    | URL                                                       | What to copy              |
| ---------- | --------------------------------------------------------- | ------------------------- |
| **Clerk**  | [dashboard.clerk.com](https://dashboard.clerk.com)        | API Keys                  |
| **Sanity** | [sanity.io/manage](https://sanity.io/manage)              | Project → API → Tokens    |
| **Mapbox** | [account.mapbox.com](https://account.mapbox.com)          | Access tokens             |

</details>

### Seed the Database

Populate Sanity with sample properties, agents, users, and amenities:

```bash
# Seed the database
npx tsx scripts/seed.ts

# Clean existing seed data before re-seeding
npx tsx scripts/seed.ts --clean
```

### Run the Dev Server

```bash
npm run dev
```

| URL                                                             | Description        |
| --------------------------------------------------------------- | ------------------ |
| [http://localhost:3000](http://localhost:3000)                   | Application        |
| [http://localhost:3000/studio](http://localhost:3000/studio)     | Sanity Studio      |
| [http://localhost:3000/dashboard](http://localhost:3000/dashboard) | Agent Dashboard  |

---

## Scripts

| Command          | Description                    |
| ---------------- | ------------------------------ |
| `npm run dev`    | Start the development server   |
| `npm run build`  | Create a production build      |
| `npm run start`  | Start the production server    |
| `npm run lint`   | Run Biome linter               |
| `npm run format` | Format code with Biome         |

---

## Architecture

### Authentication Flow

```
┌─────────────┐    ┌──────────────┐    ┌───────────────────┐
│   Sign In   │───▶│  Middleware   │───▶│  Route Protection  │
│   (Clerk)   │    │  (auth check)│    │  (redirect logic)  │
└─────────────┘    └──────────────┘    └───────────────────┘
                          │
              ┌───────────┴───────────┐
              ▼                       ▼
     ┌────────────────┐     ┌─────────────────┐
     │  New User?     │     │  Has Agent Plan? │
     │  → /onboarding │     │  → /dashboard    │
     └────────────────┘     └─────────────────┘
```

1. Users sign in via Clerk at `/sign-in`.
2. Middleware checks auth state and redirects unauthenticated users from protected routes.
3. First-time users are redirected to `/onboarding`, where a Sanity `user` document is created and Clerk metadata is synced.
4. Agents subscribe via `/pricing`, unlocking the full agent dashboard at `/dashboard`.

### Data Flow

```
Browser ──▶ Next.js Server Components ──▶ Sanity (GROQ queries)
                  │
                  ├──▶ Server Actions ──▶ Sanity (mutations + asset uploads)
                  │
                  └──▶ Clerk (auth state, user metadata, subscriptions)
```

| Path       | Description                                                                                  |
| ---------- | -------------------------------------------------------------------------------------------- |
| **Read**   | Server Components fetch data from Sanity using GROQ queries with live subscriptions.         |
| **Write**  | Server Actions handle form submissions, saved listings, lead creation, and profile updates.   |
| **Auth**   | Clerk middleware protects routes; `currentUser()` verifies identity in Server Actions.        |
| **Assets** | Images are uploaded to Sanity's asset pipeline via `lib/sanity/upload.ts`.                    |

### Sanity Content Model

| Document   | Purpose                                   |
| ---------- | ----------------------------------------- |
| `property` | Listings with images, location, pricing   |
| `agent`    | Agent profiles linked to Clerk users      |
| `user`     | Buyer/renter profiles with saved lists    |
| `lead`     | Buyer inquiries on properties             |
| `amenity`  | Reusable amenity labels and icons         |

---

## Agent Dashboard

The agent dashboard (`/dashboard`) provides a dedicated workspace for real estate agents to manage their business:

| Page              | Route                    | Description                                          |
| ----------------- | ------------------------ | ---------------------------------------------------- |
| **Overview**      | `/dashboard`             | Key metrics, recent activity, and quick-action cards  |
| **Listings**      | `/dashboard/listings`    | Browse, create, edit, and delete property listings     |
| **New Listing**   | `/dashboard/listings/new`| Rich form with image upload and location picker        |
| **Leads**         | `/dashboard/leads`       | View and manage buyer inquiries with status tracking   |
| **Analytics**     | `/dashboard/analytics`   | Interactive charts for performance insights             |
| **Profile**       | `/dashboard/profile`     | Edit agent bio, specializations, and contact info      |
| **Billing**       | `/dashboard/billing`     | Manage subscription via Clerk pricing table             |
| **Onboarding**    | `/dashboard/onboarding`  | First-time agent setup wizard                          |

---

## Deployment

The recommended deployment target is **Vercel**:

```bash
npx vercel
```

**Steps:**

1. Connect your GitHub repository to [Vercel](https://vercel.com).
2. Add all environment variables from `.env.local` to the Vercel project settings.
3. Deploy — Vercel auto-detects Next.js and configures the build.
4. Deploy your Sanity schema:

```bash
npx sanity@latest schema deploy
```

---

## Contributing

Contributions are welcome. Please follow these steps:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes with a descriptive message.
4. Push to your fork and open a pull request.

---

## License

This project is private and not licensed for redistribution. See the repository owner for usage permissions.
