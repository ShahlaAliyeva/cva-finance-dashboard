# CVA Admin

A premium personal finance admin dashboard built with **Next.js**, **React 19**, and a centralized **CVA (Class Variance Authority)** design system. Track income, budgets, savings pots, and recurring bills in a responsive, production-ready UI.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)

---

## Overview

CVA Admin is a finance dashboard scaffold that prioritizes **design consistency**, **typed variants**, and **feature-based architecture**. Every visual pattern — from navigation to data cards — flows through a single style layer, making the UI easy to extend without one-off Tailwind sprawl.

The app includes a mock authentication flow, a protected dashboard shell, and five fully built finance sections with search, filter, sort, and pagination where applicable.

---

## Features

### Authentication
- Email/password login with client-side session persistence
- Toast feedback for success and error states
- Protected dashboard routes via session guard

### Finance Overview (`/dashboard`)
- Summary cards: balance, income, expenses
- Pots, Budgets (donut chart), Transactions preview, Recurring Bills snapshot
- Responsive grid layout (desktop / tablet / mobile)

### Transactions (`/dashboard/transactions`)
- Search by name or category
- Filter: All · Income · Expense
- Sort: Latest · Oldest · Highest · Lowest · A–Z
- Pagination (5 items per page)
- Grouped by date

### Budgets (`/dashboard/budgets`)
- Total budget, spent, and remaining stats
- Donut chart with category allocation
- Per-category progress bars with near-limit warnings
- Filter and sort toolbar

### Pots (`/dashboard/pots`)
- Savings goal tracking with target progress
- Donut overview of saved amounts
- Status labels: In Progress · Nearly Complete · Goal Reached

### Recurring Bills (`/dashboard/recurring-bills`)
- Paid, upcoming, and due-soon summaries
- Monthly total donut chart
- Individual bills with frequency, due date, and status badges
- Filter and sort toolbar

### Layout & Navigation
- Fixed sidebar (desktop) with collapse toggle
- Bottom navigation (mobile / tablet)
- Scrollable main content area
- Active route indicators with brand colors

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| UI | [React 19](https://react.dev) |
| Language | [TypeScript 5](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Variants | [CVA](https://cva.style) + `clsx` + `tailwind-merge` |
| Charts | [Recharts 3](https://recharts.org) |
| Font | Plus Jakarta Sans (Google Fonts) |
| Lint | ESLint + `eslint-config-next` |

---

## Architecture

### CVA Design System

All styles are centralized under `src/styles/`. Components never define ad-hoc visual logic — they import named variants and compose with `cn()`.

```
src/styles/
├── colors.ts              # Hex palette (JS/charts single source)
├── tokens.css             # CSS custom properties (sync with colors.ts)
├── globals.css            # Tailwind entry + token import
├── index.ts               # Public variant exports
└── variants/
    ├── typography.variants.ts
    ├── surface.variants.ts
    ├── navigation.variants.ts
    ├── data-display.variants.ts
    ├── controls.variants.ts
    ├── theme.variants.ts
    ├── layout.variants.ts
    ├── budgets-page.variants.ts
    ├── pots-page.variants.ts
    └── recurring-bills-page.variants.ts
```

**Example usage:**

```tsx
import { pageTitleVariants, summaryCardVariants } from "@/src/styles";
import { cn } from "@/src/lib/cn";

<h1 className={pageTitleVariants()}>Budgets</h1>
<article className={summaryCardVariants({ variant: "dark" })}>...</article>
```

### Feature-Based Structure

```
src/
├── app/                   # Next.js App Router pages & API routes
│   ├── page.tsx           # Login
│   ├── dashboard/         # Protected finance routes
│   └── api/auth/login/    # Mock auth endpoint
├── components/ui/         # Reusable primitives (Button, Input, Form, Toast)
├── features/
│   ├── auth/              # Login form
│   └── dashboard/         # Pages, cards, data, utils
│       ├── data/          # Mock datasets per domain
│       ├── lib/           # Filter, sort, pagination helpers
│       └── components/    # Feature-scoped UI
├── lib/                   # Shared utilities (auth, api, cn)
└── styles/                # Design system
```

Each dashboard section follows the same pattern:

1. **Data** — `src/features/dashboard/data/<domain>.ts`
2. **Utils** — `src/features/dashboard/lib/<domain>-utils.ts`
3. **Page variants** — `src/styles/variants/<domain>-page.variants.ts`
4. **Page** — `src/features/dashboard/<domain>-page.tsx`
5. **Overview card** — reuses shared sub-components and links via `SectionHeader`

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or pnpm / yarn)

### Installation

```bash
git clone https://github.com/ShahlaAliyeva/cva-admin.git
cd cva-admin
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Authentication

The app uses a **mock API** for demonstration. Credentials are validated server-side; the session is stored in `sessionStorage`.

| Field | Value |
|-------|-------|
| Email | `admin@example.com` |
| Password | `password123` |

After login you are redirected to `/dashboard`. Unauthenticated access to dashboard routes redirects back to `/`.

---

## Routes

| Route | Description |
|-------|-------------|
| `/` | Login |
| `/dashboard` | Finance overview |
| `/dashboard/transactions` | Full transaction list |
| `/dashboard/budgets` | Budget categories & spending |
| `/dashboard/pots` | Savings pots & goals |
| `/dashboard/recurring-bills` | Subscriptions & recurring payments |

---

## Design Tokens

Palette is defined in `src/styles/colors.ts` and mirrored in `src/styles/tokens.css`.

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#F8F4F0` | Page canvas |
| Foreground | `#201F24` | Primary text |
| Sidebar | `#060607` | Navigation, dark cards |
| Primary / Teal | `#277C78` | Brand, positive amounts |
| Cyan | `#82C9D7` | Accent, charts |
| Peach | `#F2CDAC` | Warnings, secondary accent |
| Purple | `#626070` | Tertiary accent |
| Muted Foreground | `#696868` | Labels, secondary text |

Theme colors (`teal`, `cyan`, `peach`, `purple`) are used consistently across charts, category bars, progress fills, and bill borders.

---

## Responsive Behavior

| Breakpoint | Navigation |
|------------|------------|
| Desktop | Fixed sidebar + collapsible width |
| Tablet / Mobile | Bottom tab bar, full-width content |

Overview grids and stat cards reflow from single column to multi-column layouts automatically.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | Run ESLint |

---

## Development Guidelines

- **Import variants from `@/src/styles`** — do not inline repeated Tailwind class strings in feature components.
- **Keep mock data in `features/dashboard/data/`** — overview exports (`overviewBudgets`, `overviewPots`, etc.) stay thin re-exports.
- **Use `"use client"` only when needed** — charts, toolbars, and interactive state; prefer server components elsewhere.
- **Match existing page patterns** — header → stats → `DashboardCard` → toolbar → list.
- **SectionHeader links** — only render "See Details" when `actionHref` is provided.

---

## Roadmap

- [ ] Real authentication (JWT / OAuth)
- [ ] API integration for live finance data
- [ ] Dark mode toggle
- [ ] Automated sync between `colors.ts` and `tokens.css`
- [ ] Unit tests for filter/sort utilities (Vitest is configured)

---

## Author

**Shahla Aliyeva** — [GitHub](https://github.com/ShahlaAliyeva)

---

Built with a design-system-first mindset. Extend the variant layer, add data sources, and ship new finance sections without breaking visual consistency.
