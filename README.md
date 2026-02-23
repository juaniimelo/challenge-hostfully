# Booking Manager

A single-page booking management app built with **Next.js 16** (App Router), **React 19**, and **Zustand**. Create, list, edit, and delete bookings with client-side validation (including date overlap checks). No backend — all state lives in memory.

---

## Table of contents

- [How to run the project](#how-to-run-the-project)
- [Architecture](#architecture)
- [Folder structure](#folder-structure)
- [Validations](#validations)
- [Tech stack](#tech-stack)
- [Testing](#testing)

---

## How to run the project

### Prerequisites

- **Node.js** 18+ (recommended: 20+)
- **Yarn** (or npm / pnpm)

### Step 1: Clone and install

```bash
git clone <repository-url>
cd booking-manager
yarn install
```

### Step 2: Development

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000). The app runs with hot reload.

### Step 3: Build for production

```bash
yarn build
yarn start
```

### Step 4: Run tests

```bash
yarn test
```

Watch mode (re-run on file changes):

```bash
yarn test:watch
```

### Step 5: Lint

```bash
yarn lint
```

---

## Architecture

The project follows a **feature-based** structure with clear separation of concerns and a **domain layer** for business rules, aligned with clean architecture.

| Layer | Role |
|-------|------|
| **app/** | Entry point: root layout, global styles, and the single page. No business logic. |
| **core/** | Feature modules. **Bookings** includes: `domain/` (entity + overlap rules), layout, UI components, hooks, and Zod schema for the form. |
| **design-system/** | Reusable, presentational UI components (inputs, buttons, cards, modals, alerts, etc.). No domain knowledge. Core does not import HeroUI directly; it uses design-system only. |
| **lib/** | Shared utilities (`cn`, `formatDisplayDate`) and providers (e.g. HeroUI theme). |
| **store/** | Global state (Zustand) only. Re-exports the `Booking` type from domain; no business logic — overlap validation lives in **core/Bookings/domain**. |

**Data flow**

- `app/page.tsx` → `BookingLayout` → `BookingAside` (form) + `BookingContent` (list).
- Hooks (`useBookingForm`, `useBookingContent`, `useBookingContentCard`) read/write the store and call **domain** functions for validation; components only render and delegate.
- **Domain** (`core/Bookings/domain`) holds the `Booking` entity and pure functions `isOverlapping` / `validateBookingOverlap`; the store is a state adapter only.

**Dependency direction**

- `core` depends on `@/core/Bookings/domain`, `@/store`, `@/design-system`, `@/lib`.
- `design-system` depends only on `@/lib/utils` and HeroUI — no booking domain.
- `store` depends on `@/core/Bookings/domain` for the `Booking` type.

---

## Folder structure

```
booking-manager/
├── app/                    # Next.js App Router
│   ├── globals.css
│   ├── layout.tsx          # Root layout + Providers
│   └── page.tsx            # Main page (header, main, footer)
├── core/
│   └── Bookings/           # Bookings feature
│       ├── domain/         # Entity + business rules (no framework deps)
│       │   ├── booking.ts
│       │   ├── booking.test.ts
│       │   └── index.ts
│       ├── layout/
│       │   └── BookingLayout.tsx
│       ├── components/
│       │   ├── BookingAside/
│       │   ├── BookingContent/
│       │   ├── BookingContentCard/
│       │   ├── BookingForm/
│       │   ├── DeleteModal/
│       │   ├── EmptyState/
│       │   └── index.ts
│       ├── hooks/
│       │   ├── useBookingForm.tsx
│       │   ├── useBookingForm.test.tsx
│       │   ├── useBookingContent.tsx
│       │   └── useBookingContentCard.tsx
│       └── schemas/
│           └── bookingFormSchema.ts   # Zod schema for form
├── design-system/          # Reusable UI components + tests
│   ├── Avatar/
│   ├── Badge/
│   ├── BookingAlert/
│   ├── BookingCard/
│   ├── Button/
│   ├── CardTitle/
│   ├── ConfirmModal/
│   ├── Input/
│   ├── InputDate/
│   ├── InputText/
│   ├── MainFooter/
│   ├── MainHeader/
│   ├── Title/
│   └── index.ts
├── lib/
│   ├── utils.ts            # cn(), formatDisplayDate()
│   └── providers/
│       └── Providers.tsx   # HeroUIProvider wrapper
├── store/
│   └── useBookingStore.ts  # Zustand store only (state adapter)
├── tests/
│   └── setup.ts            # Vitest + Testing Library setup
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vitest.config.ts
└── next.config.ts
```

---

## Validations

Validations are split between **form schema (Zod)** and **domain (overlap rules)**.

**Form-level (Zod)** — `core/Bookings/schemas/bookingFormSchema.ts`

- **Guest name** — required (non-empty after trim).
- **Start date** — required.
- **End date** — required.
- **Date order** — start date must not be after end date.

**Domain (overlap)** — `core/Bookings/domain/booking.ts`

- **`validateBookingOverlap(startDate, endDate, bookings, ignoreId?)`**  
  Returns `ValidationResult`: either `{ valid: true }` or `{ valid: false, errors: string[] }`. Used when creating or editing a booking to ensure the new range does not overlap existing ones.

- **`isOverlapping(newStart, newEnd, bookings, ignoreId?)`**  
  Returns `true` if the new range overlaps any existing booking (use `ignoreId` when editing to exclude the current booking).

**Usage in the UI**

- `useBookingForm` runs Zod validation on submit, then calls `validateBookingOverlap` from domain. If the overlap check fails, it sets `errors` and does not call `addBooking` or `updateBooking`.
- `BookingForm` shows a `BookingAlert variant="error"` with the validation messages when present.

---

## Tech stack

| Category | Choice |
|----------|--------|
| Framework | Next.js 16 (App Router), React 19 |
| State | Zustand |
| UI | HeroUI, Tailwind CSS 4, Framer Motion, Lucide icons |
| Form validation | Zod + react-hook-form + @hookform/resolvers |
| Utilities | clsx, tailwind-merge |
| Testing | Vitest, Testing Library (React, DOM, Jest DOM), jsdom |
| Tooling | TypeScript 5, ESLint (Next.js config) |

No backend or API in this repo; data exists only in the Zustand store (in-memory).

---

## Testing

- **Setup:** `tests/setup.ts` imports `@testing-library/jest-dom/vitest`.
- **Config:** `vitest.config.ts` — React plugin, jsdom, path alias `@`, include `**/*.test.{ts,tsx}`.
- **Run:** `yarn test` (single run), `yarn test:watch` (watch mode).

**What’s covered**

- **Domain:** `core/Bookings/domain/booking.test.ts` — unit tests for `isOverlapping` and `validateBookingOverlap` (no overlap, overlap at start/end, contained ranges, `ignoreId` when editing).
- **Hooks:** `core/Bookings/hooks/useBookingForm.test.tsx` — tests that valid submit calls `addBooking`, and that overlapping dates do not call `addBooking` (store mock with existing booking).
- **Design-system:** Each component has a co-located `*.test.tsx` (Button, Input, InputDate, Badge, etc.). Descriptions are in English.
