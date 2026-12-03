# Zaibas ⚡️

**Zaibas** is a surplus food rescue marketplace, vendor inventory portal, and smart municipal IoT waste-collection dashboard built with **Astro** and **Tailwind CSS v4**, featuring full **Lithuanian (`lt`)** and **English (`en`)** internationalization.

- **GitHub Repository:** https://github.com/Vinod-Nex/zaibas
- **Live Demo (Cloudflare Workers):** https://zaibas.surivinodkumar10.workers.dev/

---

## Key Features

### 1. Customer Food Rescue Marketplace (`/lt/food`, `/en/food`)
- Browse surplus food bags across **Vilnius** and **Kaunas** with city filters, category tabs (Bakery, Meals, Grocery, Dairy), and keyword search.
- Interactive store pickup map powered by **Leaflet**.
- Product detail pages (`/food/[id]`) with allergen info, pickup windows, discount badges, and portion selection.
- Checkout flow (`/checkout`) supporting **15-minute reservation countdown**, **Baltic Banklinks** (Swedbank, SEB, Luminor, Revolut, Citadele), **Apple Pay / Google Pay**, and **Card** payment simulation.
- Confirmation pickup pass (`/success`) with CO₂ impact badge and automatic inventory stock deduction.

### 2. Vendor Portal (`/lt/vendor/dashboard`, `/lt/vendor/upload`)
- Role-protected vendor routes (`src/lib/session.ts` blocks customer or unauthenticated access and redirects back to `/login`).
- **Vendor Dashboard:** KPI tiles (items listed, items sold, revenue in EUR, food saved in kg), status filters (`All`, `Active`, `Sold out`, `Expired`), product editing/deletion, `Mark as sold out` / `Restock` actions, and **sold-out bell notifications** triggered automatically when customer checkout drops stock to `0`.
- **Product Upload:** Drag-and-drop image upload with mobile camera capture (`capture="environment"`), sample photo presets, expiry-aware discount suggestion, allergen checklist, validation, and a live customer-card preview.

### 3. Smart Waste IoT Telemetry (`/lt/waste`, `/en/waste`)
- Real-time simulated telemetry for municipal waste containers across Vilnius (`ID`, address, waste type, fill %, temperature, battery %, last update).
- Interactive **Leaflet** map with fill-level markers (`<50%` green, `50–80%` orange, `>80%` red).
- **Today's Route Optimizer:** Configurable fill-threshold slider using nearest-neighbor ordering from a central depot, displaying polyline routes and stops saved.
- **Weekly Collection Planner:** Recommended weekly collection frequency per container based on daily fill rate, plus IoT hardware architecture notes (ultrasonic sensor, LoRaWAN / NB-IoT, cloud gateway).

### 4. Internationalization (`lt` / `en`) & Branding
- Built-in Astro i18n routing with Lithuanian (`lt`) as the default locale (`/lt/...`) and full English (`/en/...`) routes.
- Language switcher in the header preserves the current page path across locales.
- Lithuanian `lt-LT` EUR formatting (`3,50 EUR`), localized timestamps, Lithuanian 3-form pluralization (`pluralizeLt`), and SEO `hreflang` alternate tags.
- Consistent **Zaibas · MUSTANG** emblem branding across customer and vendor views.

---

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (`^7.4.13`, static SSG output)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **State & Storage:** TypeScript + client-side `localStorage` persistence (`src/lib/session.ts`)
- **Maps & Effects:** Leaflet (`1.9.4`) & `canvas-confetti` (`1.9.3`)
- **Deployment Target:** Cloudflare Workers static assets (`wrangler.jsonc`)

---

## Prerequisites

- **Node.js:** `>=22.23.4` (see `engines.node` in `package.json`)
- **npm** (bundled with Node.js)
- **Git**

---

## Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Vinod-Nex/zaibas.git
   cd zaibas
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open **`http://localhost:4321/`** in your browser. The root `/` redirects to `/lt/` (or visit **`http://localhost:4321/en/`** directly for English).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local Astro dev server at `http://localhost:4321` |
| `npm run build` | Build production static site into `./dist/` |
| `npm run preview` | Preview the built `./dist/` output locally |
| `npm run astro -- --help` | Run Astro CLI commands |

---

## Demo Usage & Credentials

Zaibas runs completely client-side with pre-seeded mock vendors, food offers, IoT sensors, and `localStorage` persistence—no database or `.env` configuration is required to run it locally.

On `/lt/login` (or `/en/login`), you can either use the **one-click quick-fill demo buttons** below the form or enter these demo credentials manually:

| Role | Email | Password | Landing Route |
| :--- | :--- | :--- | :--- |
| **Customer** | `jonas.p@zaibas.lt` | `zaibas2026` | `/lt/food` or `/en/food` |
| **Vendor** | `info@senamiesciokepykla.lt` | `kepykla123` | `/lt/vendor/dashboard` or `/en/vendor/dashboard` |

> **Tip:** You can also use any valid email format with a password of at least 6 characters, click the **Google** quick-login button, or register a new demo account via the Sign Up tab. To reset inventory, notifications, or session state, clear `localStorage` in your browser DevTools (`zaibas_user_session`, `zaibas_inventory_v1`, `zaibas_vendor_notifications_v1`).

### Suggested Demo Walkthrough
1. **Login** (`/en/login`) as a Customer -> browse `/en/food` and the pickup map.
2. Open any product -> reserve portions -> complete simulated **Banklink** payment on `/en/checkout`.
3. View your digital pickup pass on `/en/success`.
4. Switch to **Vendor** login -> inspect KPIs, restock items, view sold-out alerts on `/en/vendor/dashboard`, and publish new items on `/en/vendor/upload`.
5. Open `/en/waste` to test live IoT telemetry updates, fill-threshold routing, and the weekly schedule view.

---

## Project Structure

```text
.
├── astro.config.mjs         # Astro configuration & lt/en i18n routing
├── wrangler.jsonc           # Cloudflare Workers static assets config (./dist)
├── package.json             # Dependencies & npm scripts
├── public/                  # Static public assets
├── src/
│   ├── components/          # UI components, BrandLogo, maps, IoT dashboard, modal, toast
│   ├── data/                # Mock vendors, food offers, Vilnius IoT containers
│   ├── i18n/                # lt.json, en.json, mockTranslations.ts, i18n helpers
│   ├── layouts/             # BaseLayout.astro (hreflang, header/footer) & VendorLayout.astro
│   ├── lib/                 # localStorage session, inventory, notifications & route guards
│   ├── pages/               # Root redirects & localized [lang]/ routes
│   └── styles/              # Tailwind CSS v4 global stylesheet
└── testsprite_tests/        # Automated end-to-end test scripts & test plan
```

---

## Deploying to Cloudflare Workers

1. Build the static bundle:
   ```bash
   npm run build
   ```
2. Deploy with Wrangler (uses `wrangler.jsonc` serving `./dist`):
   ```bash
   npx wrangler login
   npx wrangler deploy
   ```
