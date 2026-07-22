# HaloGold — Digital Gold Investment Platform

> Technical test submission for PT Sharing Vision — Front End Web Developer position.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwind-css)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/halogold-sv-test.git
cd halogold-sv-test

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to the login page.

### Running Tests

```bash
npm test
```

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Login | `/login` | Email + password validation (zod), dummy auth |
| Dashboard | `/dashboard` | Gold balance, today's price, recent transactions |
| Beli Emas | `/beli-emas` | Purchase gold, live gram calculation, QRIS payment modal |

### User Flow

```
/login → enter credentials → /dashboard → click "Beli Emas" → /beli-emas
→ enter amount → confirm → QRIS modal → simulate payment → toast → /dashboard
```

## 🏗️ Architecture

```
app/                    # Next.js App Router (thin pages, no business logic)
├── api/                # Local API routes (read from db.json)
│   ├── price/          # GET gold price
│   ├── transactions/   # GET transactions + balance
│   └── buy/            # POST purchase
├── login/
├── dashboard/
└── beli-emas/

modules/                # Feature modules (domain-scoped)
├── auth/               # LoginForm, zod schema
├── dashboard/          # GoldBalanceCard, PriceCard, TransactionList
└── gold-purchase/      # AmountInput, GramConverter, QRISModal, useGoldConversion

shared/                 # Cross-cutting concerns
├── components/         # Button, Card, Modal
├── data/db.json        # Dummy data (read-only at runtime)
├── lib/                # formatCurrency, formatDate, dummyApi (fetch wrappers)
├── store/              # Zustand store (session state)
└── types/              # User, Transaction, GoldPrice
```

### Data Flow

```
db.json (server-side) → API Routes → fetch (SWR) → Zustand Store → UI Components
```

- **API routes** read from `db.json` (static seed data)
- **SWR** fetches from API routes on page load
- **Zustand** holds session state (user, balance, transactions)
- **Purchases** update Zustand only (no write-back to db.json — safe for serverless)

## ⚠️ What's Dummy vs Real

| Feature | Status |
|---------|--------|
| Authentication | **Dummy** — no real auth, just sets user in store |
| Gold price | **Dummy** — hardcoded Rp 1.250.000/gram |
| QRIS payment | **Dummy** — QR content is a JSON string, not a real payment reference |
| Payment processing | **Dummy** — "Simulasikan Pembayaran Berhasil" button |
| Balance updates | **Session-only** — stored in Zustand, resets on page refresh |
| Transaction history | **Seeded** — 5 dummy transactions from db.json |

## 🧪 Test Coverage

- `shared/lib/formatCurrency.test.ts` — Rupiah formatting
- `shared/lib/formatDate.test.ts` — Indonesian date formatting
- `modules/gold-purchase/hooks/useGoldConversion.test.ts` — Gram calculation logic
- `modules/auth/components/LoginForm.test.tsx` — Form validation & submit flow

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **State:** Zustand
- **Forms:** react-hook-form + zod + @hookform/resolvers
- **Data Fetching:** SWR + native fetch
- **QR Code:** qrcode.react
- **Toasts:** sonner
- **Dates:** date-fns
- **Testing:** Jest + React Testing Library

## 📝 License

This project is a technical test submission — not a production application.
