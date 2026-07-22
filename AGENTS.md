<!-- BEGIN:workflow -->

# AGENT.md — HaloGold Web (Technical Test Context)

This file exists so any AI coding agent (Claude Code, Cursor, Copilot, etc.)
picking up this repo has full context without needing to re-read the BRD or
re-explain the scope. Read this before generating any code.

## 1. What this project actually is

This is a **8-hour Front End Web Developer technical test** (compressed to a
~6 hour execution target) for a job application to **PT Sharing Vision**,
based on a BRD for their product **HaloGold** — a digital gold investment app.

**Critical distinction:** the BRD describes the _full_ HaloGold product
(9 modules, 45 functional requirements). The technical test only asks for
a small, explicit subset. Do not build BRD modules that aren't listed in
section 3 below — over-scoping is a negative signal in this evaluation,
not a bonus.

## 2. Tech stack (already installed)

- Next.js (App Router, **no `src/` directory** — `app/`, `modules/`, `shared/`
  live at project root), TypeScript
- Tailwind CSS
- Zustand (state management)
- react-hook-form + zod + @hookform/resolvers (form validation)
- SWR (data fetching/caching against local API routes)
- qrcode.react (dummy QRIS code rendering)
- sonner (toast notifications)
- date-fns (date formatting)
- clsx + tailwind-merge (conditional classNames)
- react-icons
- Jest + React Testing Library (unit tests, via `next/jest`)

No axios (native `fetch` is used). No real backend, no real payment gateway,
no auth provider. Data is served by local Next.js API routes reading from a
local `db.json`, consumed client-side via SWR, with session state (balance,
transaction list) held in Zustand.

## 3. Scope — the ONLY 3 pages required

### Login (`/login`)

- Email + password fields
- Client-side validation (zod): valid email format, password min length
- Login button — **no real authentication**. On submit, just set a dummy
  user in the store and redirect to `/dashboard`.

### Dashboard (`/dashboard`)

- User's name
- Gold balance (dummy, in grams)
- Today's gold price (dummy, in Rupiah/gram)
- "Beli Emas" button → navigates to `/beli-emas`
- List of the 5 most recent transactions

### Beli Emas / Buy Gold (`/beli-emas`)

- Input: nominal in Rupiah
- Auto-calculated gram amount (nominal / current price), live as user types
- Confirm button → opens a **dummy QRIS modal**:
  - Shows amount due + a QR code (generated via `qrcode.react`, content is
    just a dummy JSON string — not a real payment reference)
  - A short countdown timer (cosmetic only, no real expiry logic)
  - A "Simulasikan Pembayaran Berhasil" button (stand-in for a real
    payment webhook, since there is no real gateway)
- On simulated success: show a "Transaksi Berhasil" toast (sonner), update
  gold balance and transaction list in the store, then return to dashboard.

## 4. No role-based access

There is **one user type only** — no admin, seller, or staff roles, and no
permission/authorization logic anywhere in this app. The BRD mentions RBAC
under its Non-Functional Requirements, but that describes the full
production system (e.g. back-office KYC approval, gerai staff), which is
entirely out of scope here. Do not add a `role` field to the `User` type or
any role-based conditional rendering — it would be unused scaffolding with
no consumer anywhere in the app.

## 5. Explicitly OUT of scope (BRD context only — do NOT implement)

KYC / selfie verification, real payment gateway integration, sell gold,
savings/target tabungan, physical gold printing/shipping, gold
tokenization/wallet/blockchain, proof of reserve, yield/akad, gift
transfers, transaction history with filters/PDF export, full profile
management (PIN, biometrics, device management), any role/permission system.
These exist in the BRD as business context for the wider HaloGold product,
not as deliverables for this test.

If there's spare time after the 3 pages are solid, optional _mock-UI-only_
bonus additions (e.g. a simple transaction history page) are fine — but
only after the core 3 pages are clean, responsive, tested, and bug-free.

## 6. Folder structure (feature/module-based, for scalability, no `src/`)

```
app/                         # routing only — keep thin, no business logic here
├── login/page.tsx
├── dashboard/page.tsx
├── beli-emas/page.tsx
├── api/
│   ├── price/route.ts
│   ├── transactions/route.ts
│   └── buy/route.ts
└── layout.tsx

modules/                     # one folder per feature/domain
├── auth/
│   ├── components/          # LoginForm.tsx
│   ├── schema.ts             # zod schema for login validation
│   └── types.ts
├── dashboard/
│   ├── components/          # GoldBalanceCard, PriceCard, TransactionList, TransactionItem
│   └── types.ts
└── gold-purchase/
    ├── components/          # AmountInput, GramConverter, QRISModal
    ├── hooks/                # useGoldConversion.ts
    └── types.ts

shared/                      # cross-cutting, reused by 2+ modules
├── components/              # Button, Card, Modal — generic/dumb UI only
├── data/
│   └── db.json               # user, goldPrice, transactions (read server-side only)
├── lib/                      # dummyApi.ts, formatCurrency.ts, formatDate.ts
├── store/                    # useAppStore.ts (Zustand)
└── types/                    # User, Transaction, GoldPrice — no `role` field

styles/
```

**Rule of thumb:** if a component/hook/type is only used inside one
module, it stays in that module. If 2+ modules need it, promote it to
`shared/`.

## 7. Data flow

```
shared/data/db.json  (read server-side only, never written back to)
   ↓
app/api/price, app/api/transactions, app/api/buy   (Next.js route handlers)
   ↓ fetch (native, no axios)
shared/lib/dummyApi.ts   (thin fetch wrappers, consumed by SWR)
   ↓
useSWR(...) in module components  →  on success, push into Zustand
shared/store/useAppStore.ts   (session state: user, goldBalance, transactions)
```

`buyGold` does not write back to `db.json` (Next.js JSON imports are
read-only at runtime, and writing to disk is unsafe on serverless hosting
like Vercel). The API route computes and returns the new transaction +
balance; the **client-side Zustand store** is the source of truth for the
running session from that point on.

## 8. Zustand store shape (suggested)

```ts
interface User {
  name: string;
  email: string;
}

interface Transaction {
  id: string;
  type: "buy" | "sell";
  amountRupiah: number;
  gram: number;
  createdAt: string; // ISO date
}

interface AppState {
  user: User | null;
  goldBalance: number;
  transactions: Transaction[]; // most recent first, max 5
  login: (name: string, email: string) => void;
  setInitialData: (balance: number, transactions: Transaction[]) => void;
  applyPurchase: (transaction: Transaction, newBalance: number) => void;
}
```

## 9. Testing (Jest + React Testing Library)

Not explicitly required by the test brief, but included as a clean-code
signal. Keep it scoped — a handful of high-value tests, not full coverage:

- `modules/gold-purchase/hooks/useGoldConversion.test.ts` — pure gram
  calculation logic (this is the easiest to justify and explain in the
  interview)
- `shared/lib/formatCurrency.test.ts` / `formatDate.test.ts`
- `modules/auth/components/LoginForm.test.tsx` — invalid email/password
  shows validation errors; valid input calls the submit handler

Setup: `next/jest` config (`jest.config.js` using `next/jest`'s
`createJestConfig`), `@testing-library/react`, `@testing-library/jest-dom`.
Run tests only after all 3 pages work end-to-end — do not let test setup
eat into the time budget for the core deliverable.

## 10. Conventions

- TypeScript strict, no `any`
- Components: PascalCase file + export name match
- Keep `app/*/page.tsx` files thin — they compose module components, no
  inline business logic
- Currency formatting and date formatting go through `shared/lib` helpers,
  never inline `toLocaleString` scattered across components
- Tailwind only, no CSS modules, no styled-components
- No `role` field or permission checks anywhere (see section 4)

## 11. Deliverable checklist

- [ ] 3 pages working end-to-end with the flow above
- [ ] Responsive at 375px / 768px / 1440px
- [ ] A few unit tests covering conversion logic, formatters, and login validation
- [ ] README.md: install steps (`npm install`, `npm run dev`, `npm test`),
      short architecture explanation, note on what's dummy vs real
- [ ] Deployed to Vercel (free tier)
- [ ] Pushed to a public GitHub repo
- [ ] Candidate can explain every part of the code in the interview —
    don't include anything you can't explain
<!-- END:workflow -->
