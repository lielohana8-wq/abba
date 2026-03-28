# Factory Innovation Hub

A full-featured, multi-tenant SaaS platform for managing factory innovation programs — from employee idea submission through ROI tracking and implementation.

## Architecture Plan

### 1. Component Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│  Root Layout (Server)                                               │
│  ├─ Providers (Client: Theme + React Query)                         │
│  │  ├─ Auth Group (/login)                                          │
│  │  │  └─ Login Page — SMS verification flow                        │
│  │  └─ Dashboard Group (/)                                          │
│  │     ├─ DashboardLayout (Sidebar + Header + Walkthrough)          │
│  │     ├─ Dashboard — KPIs, charts, recent ideas                    │
│  │     ├─ Ideas — list, filters, CRUD                               │
│  │     │  ├─ New Idea — form + AI suggestions + duplicate detection │
│  │     │  └─ Idea Detail — timeline, status, ROI                    │
│  │     ├─ Chat — real-time idea chat with auto-conversion           │
│  │     ├─ AI Generator — problem → improvement suggestions          │
│  │     ├─ ROI Calculator — interactive savings calculator            │
│  │     ├─ Innovation Map — factory heatmap visualization            │
│  │     ├─ Leaderboard — employee rankings + podium                  │
│  │     ├─ Campaigns — innovation drives management                  │
│  │     ├─ Tracking — idea implementation lifecycle                   │
│  │     ├─ Analytics — charts, radar, department breakdown            │
│  │     ├─ Knowledge Base — searchable idea repository               │
│  │     ├─ Help Center — FAQ, tutorials, categories                  │
│  │     └─ Settings                                                   │
│  │        ├─ Factory — company profile                               │
│  │        ├─ Employees — CRUD, roles                                 │
│  │        └─ Subscription — tier management                          │
└──┴───────────────────────────────────────────────────────────────────┘
```

### 2. Technical Stack

| Layer        | Technology                          |
|-------------|-------------------------------------|
| Framework   | Next.js 14 (App Router)             |
| Language    | TypeScript (strict)                 |
| UI Library  | Material UI 5                       |
| State       | Zustand (global) + React Query      |
| Charts      | Recharts                            |
| Forms       | React Hook Form + Zod               |
| Auth        | JWT (jose) + SMS OTP                |
| Database    | PostgreSQL + Prisma ORM             |
| Deployment  | Docker + Docker Compose             |

### 3. Data Model

17 tables covering factories, employees, ideas (with status workflow), ROI calculations, campaigns, chat messages, innovation map areas, subscriptions, help articles, and verification codes — all with multi-tenant isolation via `factoryId`.

### 4. Module Map (Spec → Implementation)

| Spec Module                 | Page Route            | API Route           | Status |
|----------------------------|-----------------------|---------------------|--------|
| Factory Management          | `/settings/factory`   | `/api/factories`    | ✅     |
| Employee Management         | `/settings/employees` | `/api/employees`    | ✅     |
| Idea Submission             | `/ideas/new`          | `/api/ideas`        | ✅     |
| Internal Idea Chat          | `/chat`               | WebSocket-ready     | ✅     |
| AI Idea Generator           | `/ai-generator`       | `/api/ai`           | ✅     |
| ROI Engine                  | `/roi`                | `/api/roi`          | ✅     |
| Innovation Map              | `/innovation-map`     | —                   | ✅     |
| Duplicate Detection         | `/ideas/new` (inline) | `/api/ai`           | ✅     |
| Leaderboard                 | `/leaderboard`        | `/api/analytics`    | ✅     |
| Innovation Campaigns        | `/campaigns`          | `/api/campaigns`    | ✅     |
| Idea Tracking               | `/tracking`           | `/api/ideas`        | ✅     |
| Analytics Dashboard         | `/analytics`          | `/api/analytics`    | ✅     |
| Knowledge Base              | `/knowledge-base`     | `/api/ideas`        | ✅     |
| Subscription System         | `/settings/subscription`| `/api/subscriptions`| ✅     |
| Help Center                 | `/help`               | —                   | ✅     |
| Tooltip Help                | All pages (component) | —                   | ✅     |
| First-Time Walkthrough      | Global (component)    | —                   | ✅     |

---

## Project Structure

```
factory-innovation-platform/
├── prisma/
│   ├── schema.prisma          # Complete data model (17 tables)
│   └── seed.ts                # Demo data seeder
├── src/
│   ├── app/
│   │   ├── (auth)/login/      # SMS login page
│   │   ├── (dashboard)/       # Protected dashboard routes
│   │   │   ├── dashboard/     # Main KPI dashboard
│   │   │   ├── ideas/         # Ideas list, new, [id]
│   │   │   ├── chat/          # Idea chat
│   │   │   ├── ai-generator/  # AI suggestions
│   │   │   ├── roi/           # ROI calculator
│   │   │   ├── innovation-map/# Factory heatmap
│   │   │   ├── leaderboard/   # Employee rankings
│   │   │   ├── campaigns/     # Innovation campaigns
│   │   │   ├── tracking/      # Implementation tracking
│   │   │   ├── analytics/     # Charts & reports
│   │   │   ├── knowledge-base/# Idea repository
│   │   │   ├── help/          # Help center
│   │   │   ├── settings/      # Factory, employees, subscription
│   │   │   ├── loading.tsx    # Skeleton loading state
│   │   │   └── error.tsx      # Error boundary
│   │   ├── api/               # 12 API route handlers
│   │   │   ├── auth/          # SMS OTP login
│   │   │   ├── ideas/         # CRUD + status workflow
│   │   │   ├── employees/     # Employee management
│   │   │   ├── campaigns/     # Campaign CRUD
│   │   │   ├── chat/          # Chat + auto idea conversion
│   │   │   ├── ai/            # AI generation + duplicate detection
│   │   │   ├── roi/           # ROI calculation engine
│   │   │   ├── analytics/     # Dashboard analytics
│   │   │   ├── factories/     # Factory profile management
│   │   │   ├── subscriptions/ # Tier management
│   │   │   ├── search/        # Global cross-entity search
│   │   │   └── innovation-map/# Heatmap data
│   │   ├── layout.tsx         # Root layout with fonts
│   │   ├── providers.tsx      # Theme + React Query + Notifications
│   │   ├── page.tsx           # Redirect to /dashboard
│   │   └── not-found.tsx      # Custom 404 page
│   ├── components/
│   │   ├── layout/            # Sidebar, Header, DashboardLayout
│   │   ├── ui/                # Reusable: StatCard, StatusChip, PageHeader…
│   │   ├── shared/            # FeatureGate, LoadingStates, Notifications
│   │   └── walkthrough/       # First-time user tour
│   ├── config/                # Navigation, status config, pricing, constants
│   ├── hooks/                 # useDebounce, usePagination, useROI, queries
│   ├── lib/                   # Prisma client, JWT auth, validations, utils
│   ├── services/              # API client service layer
│   ├── store/                 # Zustand: auth, UI, ideas filters
│   ├── theme/                 # MUI theme (light/dark) + provider
│   ├── types/                 # Complete TypeScript domain types
│   └── middleware.ts          # Auth guard + header injection
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── .gitignore
├── next.config.js
├── tsconfig.json
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 14+ (or use Docker)

### Quick Start

```bash
# 1. Clone and install
cd factory-innovation-platform
npm install

# 2. Set up environment
cp .env.example .env
# Edit .env with your DATABASE_URL

# 3. Set up database
npx prisma generate
npx prisma db push
npm run db:seed

# 4. Start development server
npm run dev
```

### Docker Setup

```bash
docker-compose up -d
# App runs on http://localhost:3000
# PostgreSQL on localhost:5432
```

### Demo Accounts

After seeding, log in with:

| Role          | Phone           |
|--------------|-----------------|
| Admin         | +15551000001    |
| Manager       | +15551000002    |
| Employee      | +15551000004    |

In development, the verification code is returned in the API response.

## Key Design Decisions

1. **Multi-tenant isolation** — All queries filter by `factoryId` from JWT session
2. **Role-based access** — Hierarchical: Super Admin > Factory Admin > Manager > Employee
3. **Tier-gated features** — AI Generator (Advanced+), Innovation Map (Premium)
4. **Optimistic UI** — React Query with stale-while-revalidate for snappy UX
5. **Client components only when needed** — Server components by default per Next.js best practices
6. **Zustand over Context** — Simpler, no provider nesting, built-in selectors

## Production Checklist

- [ ] Replace JWT_SECRET with cryptographically random 64+ char string
- [ ] Integrate Twilio/MessageBird for real SMS OTP delivery
- [ ] Connect AI routes to OpenAI/Anthropic for actual idea generation
- [ ] Set up S3/MinIO for media file uploads
- [ ] Add rate limiting middleware
- [ ] Configure CORS for production domain
- [ ] Set up error tracking (Sentry)
- [ ] Enable Prisma connection pooling (PgBouncer)
- [ ] Add E2E tests (Playwright)
