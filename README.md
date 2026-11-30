# DzairPlan

Premium travel-planning web application for discovering Algeria. A local frontend prototype — no paid APIs, no backend, `localStorage` persistence — built with React 18, Vite, Framer Motion, and plain JavaScript (no TypeScript).

## What it does

Discover Algerian destinations across 58 wilayas, browse experiences, plan trips, build itineraries, and track budgets — all in Algerian dinars (DZD), in French, Arabic, or English.

- **Explore** destinations by wilaya, region, and tag (culture, nature, désert, mer, aventure…)
- **Plan** a trip: destination, dates, travelers, transport preference
- **Itinerary** per day: activities, locations, estimated costs
- **Budget** tracker: expenses by category/day/destination with DZD calculations (integer math, no float errors)
- **Settings**: language (FR/AR/EN, RTL-aware) and currency display (DZD primary; EUR/USD reference-only)

## Foundation stage (done)

- Vite + React 18 dev/build stack (`npm run dev`, `npm run build`, `npm run preview`)
- Custom hash-based router (`src/utils/router.js`, `#/path`) with 9 views — no `react-router-dom`
- Localization layer: FR default, AR with `dir="rtl"` on `<html>`, EN fallback; keyed dictionaries in `src/locales/`
- Reference data foundation: versioned geography (58 wilayas in 6 regions), destinations, transport modes, lodging types, activities — pure JS modules in `src/data/`
- Currency utilities (`src/utils/currency.js`): DZD integer minor-unit math, `Intl.NumberFormat` formatting, approximate EUR/USD reference conversions clearly marked as estimates
- Design tokens in `src/utils/constants.js` (colors mirrored as CSS variables)

## Stack

| Layer | Choice |
|---|---|
| Build tool | Vite 5 |
| Framework | React 18.3 (JSX, JavaScript) |
| Styling | Custom CSS, CSS custom properties / design tokens |
| Icons | lucide-react |
| Animations | framer-motion |
| 3D | three + @react-three/fiber + @react-three/drei |
| Charts | recharts |
| Routing | Custom lightweight router |
| State | React Context + custom hooks |
| Persistence | localStorage (graceful degradation) |

See `DEVELOPMENT-PLAN.md` for the agreed roadmap, folder structure, data model, localization strategy, and risks.

## Data at a glance

| Module | Entries |
|---|---|
| Geography (`src/data/geography.js`) | 58 wilayas, 6 regions |
| Destinations (`src/data/destinations.js`) | 20 sample Algerian destinations |
| Transport (`src/data/transport.js`) | 5 modes (train, bus, grand taxi, location voiture, avion) |
| Lodging (`src/data/lodging.js`) | 6 properties across 5 types |
| Activities (`src/data/activities.js`) | 8 experiences |

All prices are indicative estimates in whole DZD per day/night/person — labelled `estimation indicative`, never live tariffs or verified commercial prices.

## Getting started

```bash
# install dependencies
npm install

# dev server with hot reload
npm run dev

# production build
npm run build

# preview the production build locally
npm run preview
```

Typecheck (no `test`/`typecheck` script exists):

```bash
npx tsc --noEmit
```

## Data model & localization

- Languages: French (default), Arabic, English. One set of components — no per-language duplication. `dir="rtl"` applied to `<html>` for Arabic; logical CSS properties used throughout.
- Currency: DZD default, formatted with `Intl.NumberFormat`. EUR/USD are reference-only approximations, never used for pricing or bookings.
- Geography: versioned dataset (`GEOGRAPHY_VERSION` in `src/utils/constants.js`), configurable for future administrative updates without touching components.

## What is explicitly NOT claimed

No real-time hotel availability, no confirmed reservations, no transportation or flight bookings, no live prices, no cloud sync, no payments. All costs are estimates labelled as such. See `DEVELOPMENT-PLAN.md` §9.

## License

UNLICENSED — internal prototype.
