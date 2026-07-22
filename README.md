# HaloGold — Digital Gold Investment Platform

> Technical test submission for PT Sharing Vision — Front End Web Developer position.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwind-css)

## 🚀 Getting Started (Local Installation)

This application uses a standard Node.js environment. Please follow these steps to run the application on your local machine:

### Prerequisites

- Node.js 22+
- npm 10+

### Installation (Standard / npm)

```bash
# Clone the repository
git clone https://github.com/your-username/halogold-svtestfe-2026
cd halogold-svtestfe-2026

# Install dependencies
npm install

# Start development server
npm run dev
```

### Installation (via Docker)

If you prefer to run the application without manually installing dependencies on your OS, you can use Docker Compose:

> **Note:** The current Docker setup (via `Dockerfile` and `compose.yaml`) is optimized to run in **Production Mode** (`npm run build` and `npm start`).

```bash
# Start the container
docker compose up -d
```

The application will be automatically built and started inside the container.

Open [http://localhost:3000](http://localhost:3000) in your browser. The application will automatically redirect you to the `/login` page.

> **Dummy Login Credentials**
>
> - Email: `test@example.com`
> - Password: `password123`

### Running Tests

To validate logic and components, run:

```bash
npm test
```

---

## 🎯 Requirements Fulfillment (Core vs Bonus)

This application was built to fulfill all the mandatory requirements (_Core_) according to the BRD case study, along with the addition of several extra features (_Bonus_) to complete the application flow.

### 🟢 Core Features (Per BRD Case Study)

1. **Login Page (`/login`)**
   - ✅ Email & Password inputs with format validation (client-side via Zod).
   - ✅ Login button without a real authentication backend (mock API only).

2. **Dashboard Page (`/dashboard`)**
   - ✅ Displays User Name.
   - ✅ Displays dynamically calculated Gold Balance.
   - ✅ Displays today's Gold Price.
   - ✅ Includes the primary **"Beli Emas"** (Buy Gold) button.
   - ✅ Displays a list of the 5 most recent transactions.

3. **Buy Gold Page (`/beli-emas`)**
   - ✅ Rupiah nominal input form.
   - ✅ Automatic & real-time calculation of gold gram conversion based on the current gold price.
   - ✅ Confirmation button with validation (triggers a dummy QRIS Modal).
   - ✅ "Transaksi Berhasil" (Transaction Successful) toast notification on success.

### 🌟 Bonus Features (Additional Initiatives)

1. **Sell Gold Feature (`/jual-emas`)**
   - Ability to liquidate/sell gold balance back to Rupiah with maximum balance validation checks.

2. **Admin Update Price Feature (`/admin/emas`)**
   - A dedicated page (accessible via the ✏️ icon on the Dashboard's Price Card) to globally update the gold price.

3. **Premium Design (Dark Claymorphism)**
   - A complete design overhaul from standard defaults to a **Dark Claymorphism** theme featuring custom CSS Tokens, 3D soft shadows, glassmorphism, and interactive transitions.

4. **Dynamic Global State Management (Zustand)**
   - Although dummy data is used, the entire application session state (balance, price, history) is interconnected and mutated interactively via `useAppStore`, acting as the single source of truth for the user's active session.

---

## 🏗️ Architecture

```
app/                    # Next.js App Router (thin pages, routing logic)
├── api/                # Local Next.js API routes (backend replacement)
│   ├── price/          # GET price
│   ├── transactions/   # GET initial transactions
│   ├── buy/            # POST purchase
│   └── sell/           # POST sale
├── admin/emas/         # [Bonus] Admin page to update price
├── login/              # Login Page
├── dashboard/          # Dashboard Page
├── beli-emas/          # Purchase Page
└── jual-emas/          # [Bonus] Sell Page

modules/                # Domain-scoped Features (Modular Architecture)
├── auth/               # LoginForm, validation schema
├── dashboard/          # Cards (Balance, Price), TransactionList
└── gold-purchase/      # AmountInput, GramConverter, QRISModal

shared/                 # Cross-cutting concerns & Shared Logic
├── components/         # Reusable UI (Button, Card, Modal)
├── data/db.json        # Static dummy database
├── lib/                # Utils (formatCurrency, formatDate, dummyApi)
├── store/              # Zustand state manager
└── types/              # TypeScript Interfaces
```

### Data Flow

```text
db.json (static seed) → Next API Routes → dummyApi (fetch wrapper) → Zustand Store → UI Components
```

Due to the serverless architecture, API Routes only read from `db.json`. Transaction mutations (like Buy/Sell/Update Price) are handled mathematically by the API Routes and then applied to the client's Zustand State. This ensures calculations remain consistent like a real app, although the data will reset upon page refresh.

## ⚠️ What's Dummy vs Real

| Feature                    | Implementation Status                                                                                           |
| -------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Authentication**         | **Mock** — Login succeeds based on a hardcoded password, no JWT.                                                |
| **Gold Price**             | **Dynamic Mock** — Default price from `db.json`, but can be changed dynamically during the app session.         |
| **QRIS & Payment Gateway** | **Mock** — Uses static `qrcode.react` with a cosmetic countdown timer.                                          |
| **Data Persistence**       | **Session-only** — Stored in memory via Zustand to avoid read-only file system errors on platforms like Vercel. |

## 📝 License

This project is a technical test submission — not a production application.
