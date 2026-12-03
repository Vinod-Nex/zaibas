# DESIGN.md — Žaibas Design System

An ultra-refined, high-density, Vercel-inspired design system engineered for **Žaibas** — Lithuania's food waste prevention marketplace and IoT municipal waste container telemetry platform.

---

## 1. Visual Philosophy & Foundations

- **Aesthetic**: Monochromatic architectural foundation (pitch blacks, zinc grays, clean whites) infused with high-energy electric accents (**Electric Amber/Gold** `rgb(245, 158, 11)` representing lightning/žaibas, and **Emerald Eco** `rgb(16, 185, 129)` for food rescue & sustainability).
- **Surface Hierarchy**: Layered dark and light surfaces with crisp `1px` subtle borders (`border-zinc-200` in light, `border-zinc-800` in dark).
- **Typography**: Precision geometric sans (Geist/Inter) with strict tabular figures (`tabular-nums`) for currency (EUR), countdown timers, and IoT telemetry metrics.
- **Density**: High-utility scannability. Information is presented with crisp badge tags, pill indicators, and subtle glassmorphic backdrop blurs.

---

## 2. Design Tokens

### Colors
```css
/* Core Neutrals */
--bg-canvas: #09090b;       /* Zinc 950 */
--bg-surface: #18181b;      /* Zinc 900 */
--bg-card: #27272a;         /* Zinc 800 */
--border-subtle: #3f3f46;   /* Zinc 700 / 800 */
--text-primary: #f4f4f5;    /* Zinc 100 */
--text-secondary: #a1a1aa;  /* Zinc 400 */
--text-muted: #71717a;      /* Zinc 500 */

/* Brand & Status Accents */
--brand-zaibas: #eab308;    /* Electric Yellow / Lightning */
--brand-accent: #f59e0b;    /* Amber 500 */
--eco-green: #10b981;       /* Emerald 500 - Food Rescued */
--alert-urgent: #ef4444;    /* Red 500 - Imminent Expiry / Full Bin */
--cold-blue: #3b82f6;       /* Blue 500 - Chilled goods / IoT Sensor */
```

### Typography Hierarchy
- **Display / H1**: 2.25rem (36px), 700 font weight, tight tracking (`tracking-tight`).
- **Section / H2**: 1.5rem (24px), 600 font weight.
- **Card Title / H3**: 1.125rem (18px), 600 font weight.
- **Body**: 0.875rem (14px) – 1rem (16px), 400/500 font weight.
- **Meta / Micro**: 0.75rem (12px), 500 font weight, uppercase tracking (`tracking-wider`).

---

## 3. Core Modules & Component Architecture

### Module 1: Food Waste Marketplace
1. **Dynamic Discount Engine**: Real-time decaying price slider. E.g., Fresh bakery items start at -30%, drop to -50% at 18:00, and -70% at 20:00 before store closing.
2. **Food Item Cards**:
   - Provider badge (Restaurant / Grocery / Bakery in Vilnius, Kaunas, Klaipėda).
   - Dynamic discount pill badge (`-50%`, `-70%`).
   - Countdown timer with urgency indicator.
   - Original vs. Discounted EUR pricing (`12.50 €` -> `3.75 €`).
   - Quick-reserve & Instant Modal Checkout.
3. **Interactive Food Rescue Map**:
   - Leaflet/Vector styled map representing Lithuanian cities (Vilnius Old Town, Naujamiestis, Šnipiškės, Kaunas Center).
   - Filter pins by category (Meals, Pastries, Groceries, Vegan).

### Module 2: Waste-Container IoT Telemetry Dashboard
1. **Live Container Fleet Overview**:
   - Fill Level % gauges (Green <50%, Amber 50-80%, Red >80%).
   - IoT Telemetry: Temperature (°C), Battery level (%), Methane/Odor ppm, Tilt sensor.
2. **Smart Route Dispatcher**:
   - Priority truck collection alerts for containers >85% capacity.
   - CO2 & fuel savings calculation for municipal waste haulers.

### Module 3: Internationalization (i18n)
- Seamless Lithuanian (`LT`) / English (`EN`) localization toggles.
- Currency formatted in EUR (`€`) conforming to Lithuanian market standards.
