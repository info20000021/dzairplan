# DzairPlan — Development Plan

Premium travel-planning web application for discovering Algeria. Local frontend prototype (no paid APIs, no backend, `localStorage` persistence).

**Source:** Prompts 1–8 (Prompt 1 = architecture & roadmap; Prompts 2–8 = implementation stages; Prompt 8 = final audit).

**Status:** Awaiting approval before implementation.

---

## 1. Technology stack (agreed, no additions beyond what is listed)

| Layer | Choice | Notes |
|---|---|---|
| Build tool | Vite | Dev server + production build |
| Framework | React (JSX, JavaScript — **no TypeScript**) | Functional components + hooks |
| Styling | Custom CSS (CSS custom properties / design tokens) | No CSS-in-JS, no UI framework |
| Icons | lucide-react | |
| Animations | framer-motion (Motion for React) | Page transitions, entrance, hover |
| 3D | three + @react-three/fiber + @react-three/drei | Algeria geographical scene + fallback |
| Charts | recharts | Budget analytics |
| Routing | Custom lightweight router (src/utils/router.js) | Avoids an extra dependency (react-router-dom not in agreed stack) |
| State | React Context + useReducer + custom hooks | No Redux/Zustand |
| Persistence | localStorage via utility hooks | Graceful degradation (private browsing, quota) |

**Packages to install:** `react`, `react-dom`, `vite`, `lucide-react`, `framer-motion`, `three`, `@react-three/fiber`, `@react-three/drei`, `recharts`.

Nothing else. Check `package.json` before installing (none exists yet — this is a greenfield project).

---

## 2. Folder structure

```
DzairPlan/
├── index.html
├── vite.config.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── DEVELOPMENT-PLAN.md
├── public/
│   └── assets/
│       ├── images/              (destination photography, placeholders)
│       └── fallback-map.svg     (2D static Algeria map for WebGL fallback)
└── src/
    ├── main.jsx
    ├── App.jsx                  (router + providers + route rendering)
    ├── index.css
    ├── assets/
    │   ├── images/
    │   └── icons/
    ├── components/
    │   ├── layout/              Navbar.jsx, Footer.jsx, Layout.jsx,
    │   │                        LanguageSelector.jsx, CurrencyDisplay.jsx
    │   ├── ui/                  Button.jsx, Card.jsx, Modal.jsx, Dropdown.jsx,
    │   │                        FormControl.jsx, Input.jsx, EmptyState.jsx,
    │   │                        Tooltip.jsx, Notification.jsx, Loader.jsx, Badge.jsx
    │   ├── landing/             Hero.jsx, DestinationSearch.jsx, Collections.jsx,
    │   │                        FeaturedExperiences.jsx, SeasonalRecommendations.jsx,
    │   │                        DiversitySection.jsx
    │   ├── explorer/            DestinationList.jsx, DestinationCard.jsx,
    │   │                        FilterPanel.jsx
    │   ├── map3d/               AlgeriaMap.jsx, DestinationMarker.jsx, RouteLine.jsx,
    │   │                        InfoPanel.jsx, FallbackMap.jsx
    │   ├── trips/               TripList.jsx, TripCard.jsx, TripForm.jsx,
    │   │                        TripEditor.jsx
    │   ├── itinerary/           ItineraryList.jsx, ActivityCard.jsx, ActivityForm.jsx,
    │   │                        Timeline.jsx, DayGrouper.jsx
    │   ├── budget/              BudgetSummary.jsx, ExpenseList.jsx, ExpenseForm.jsx,
    │   │                        CategoryChart.jsx, DailyChart.jsx, UtilizationChart.jsx
    │   ├── travel-info/         TransportationCard.jsx, AccommodationCard.jsx,
    │   │                        ActivityInfoCard.jsx
    │   └── settings/            SettingsPage.jsx
    ├── hooks/
    │   ├── useLanguage.js
    │   ├── useStorage.js        (localStorage wrapper with error handling)
    │   ├── useTrips.js
    │   ├── useItinerary.js
    │   ├── useBudget.js
    │   ├── useCurrency.js
    │   └── useMediaQuery.js
    ├── context/
    │   ├── AppContext.jsx
    │   └── AppContextProvider.jsx
    ├── data/
    │   ├── geography.js         (versioned wilayas, communes, regions)
    │   ├── destinations.js      (16 sample Algerian destinations)
    │   ├── transportation.js    (modes + estimated DZD prices)
    │   ├── accommodation.js     (categories)
    │   ├── activities.js        (activity categories)
    │   └── expenses.js          (expense categories)
    ├── locales/
    │   ├── en.js
    │   ├── fr.js
    │   └── ar.js
    ├── utils/
    │   ├── currency.js          (formatDZD, parseMoney, cents-based rounding)
    │   ├── dates.js
    │   ├── validation.js
    │   ├── router.js            (custom Router/Route/Link/useRoute)
    │   └── constants.js
    ├── pages/
    │   ├── Home.jsx
    │   ├── Explore.jsx
    │   ├── Destinations.jsx
    │   ├── PlanTrip.jsx
    │   ├── MyTrips.jsx
    │   ├── Itinerary.jsx
    │   ├── Budget.jsx
    │   ├── TravelInfo.jsx
    │   └── Settings.jsx
    └── styles/
        ├── tokens.css           (design tokens: colors, type, spacing, breakpoints)
        ├── base.css             (reset, typography, dir-aware rules)
        └── layout.css
```

**Rule:** no giant files; each component/file has a single responsibility; shared UI lives in `components/ui`.

---

## 3. Data model

### Versioned administrative geography (`src/data/geography.js`)

```js
export const GEOGRAPHY_VERSION = "1.0.0"

export const geography = {
  version: "1.0.0",
  updatedAt: "2026-11-29",
  regions: [ { id, name: { fr, ar, en } } ],
  wilayas: [ { id, code, name: { fr, ar, en }, regionId } ],
  communes: [ { id, wilayaId, name: { fr, ar, en } } ],
}
```

- Versioned so the number of wilayas is never assumed permanent.
- Configurable and extensible (add/override without touching components).

### Destinations (`src/data/destinations.js`)

16 sample destinations: Alger, Oran, Constantine, Béjaïa, Jijel, Tlemcen, Ghardaïa, Timimoun, Taghit, Djanet, Tamanrasset, Annaba, Tizi Ouzou, Biskra, Sétif, Timgad.

Each: id, name, wilaya, region, description, category (coastal/saharan/mountain/cultural/historical/adventure), attractions[], duration, estimatedBudgetDZD, bestSeason, transportationOptions[], travelerProfiles[], image, coordinates (illustrative, clearly labelled as illustrative, never invented as official).

### Trips (`useTrips`)

```js
{ id, name, startLocation, destination, wilaya, intermediateDestinations: [],
  departureDate, returnDate, travelers, travelerCategory,
  transportationPreference, estimatedBudget, currency: "DZD", notes,
  createdAt, updatedAt }
```

### Itinerary activities (`useItinerary`)

```js
{ id, tripId, title, date, time, location, wilaya, category,
  description, estimatedCost: 0, duration, notes, order }
```

### Expenses (`useBudget`)

```js
{ id, tripId, name, amount, currency, category, date, destination, wilaya,
  description, paymentMethod, beneficiaries }
```

All IDs are stable (uuid-like). Deleting a trip removes its activities and expenses (no orphans).

---

## 4. Algerian localization strategy

- **Languages:** French (default), Arabic, English — translation dictionaries in `src/locales/`.
- **Direction:** `dir="rtl"` on `<html>` for Arabic; `dir="ltr"` for French/English. One set of components — no duplication per language.
- **Currency:** Algerian dinar (DZD) default, `Intl.NumberFormat` with `currency: "DZD"`, consistent everywhere. Prepared for future currencies via a currency config.
- **Estimated vs verified:** All sample prices labelled "estimate" (`estimation`), never presented as live tariffs or verified commercial prices.
- **Geography:** versioned wilaya/commune/region dataset, configurable for future administrative updates.
- **RTL safety:** logical CSS properties / direction-aware spacing; mirroring checked for Arabic; no broken alignment.

---

## 5. Design system (Prompt 3)

Tokens in `src/styles/tokens.css`:
- White `#FFFFFF`, deep green `#087443`, warm gold `#D9A441`, deep navy, soft sand backgrounds, light green-tinted surfaces, subtle green borders/shadows.
- Premium sans-serif, editorial headings, consistent type scale, proportional numerals for prices.
- Rounded cards, subtle shadows/depth, clean spacing.

Components (reusable, accessible): navigation & logo, language selector, currency display, buttons (primary/secondary), destination cards, wilaya controls, search/filter, trip summary cards, itinerary timeline, budget cards, charts/progress, transportation cards, accommodation cards, activity cards, modals, dropdowns, form controls, empty states, tooltips, notifications, loaders, errors.

Animations (framer-motion): page transitions, entrance, hover, card interactions, modal transitions, navigation feedback, subtle scroll effects — respecting `prefers-reduced-motion`.

Responsive: desktop, laptop, tablet, mobile. Accessibility: semantic HTML, keyboard navigation, ARIA labels, visible focus states, sufficient contrast, reduced-motion.

---

## 6. Implementation stages

| Stage | Source | Scope |
|---|---|---|
| **1 — Foundation** | Prompt 2 | Vite app, custom router, shell + navigation (9 views), localization foundation (FR/AR/EN + dir), geography data foundation, currency utility, README. |
| **2 — Design system** | Prompt 3 | Design tokens, all shared UI components, theming, responsive + accessibility, animations, apply to shell. |
| **3 — Landing + explorer** | Prompt 4 | Hero ("Discover Algeria. Experience a thousand journeys."), search, destination cards, 10 collections, featured experiences, seasonal recommendations, diversity section, footer, working search/filters, transfer destination to trip planner. |
| **4 — 3D Algeria map** | Prompt 5 | React Three Fiber scene: Algeria geometry, coastline, Sahara details, gold destination markers (10 destinations), green highlights, curved routes, animated elements, info panel, WebGL fallback, reduced-motion, responsive. |
| **5 — Trips + itinerary** | Prompt 6 | Trip create/edit/delete, multi-destination trips, activities (add/edit/remove/reorder/day grouping), timeline, validation, localStorage persistence, empty states. |
| **6 — Budget tracker** | Prompt 7 | Expense CRUD, DZD calculations (cents-based, no float errors), category/daily/destination breakdown, Recharts charts, over-budget warning, validation, localStorage. |
| **7 — Audit + production** | Prompt 8 | Production build, fix syntax/imports/dependency issues, browser checks, navigation, search, filters, language switching, RTL/LTR, DZD formatting, trip/itinerary/budget flows, persistence, malformed storage, responsiveness, overlap/clipping, animations, keyboard/a11y, contrast, no secrets, no fake availability claims, final build, report. |

Each stage ends with: run build/lint checks, verify in browser (or via source inspection), report files changed, commands executed, remaining issues.

---

## 7. Technical risks & mitigations

| Risk | Mitigation |
|---|---|
| WebGL unavailable / poor mobile GPU performance | 2D SVG/CSS fallback map; scene unmounts gracefully; site works without 3D. |
| RTL Arabic breaking layouts | Direction-aware CSS, test all three languages, no per-language components. |
| localStorage quota / malformed JSON / private browsing | `try/catch` around storage, schema validation on read, graceful degradation. |
| Bundle size (three.js + fiber + drei) | Lazy-load the 3D scene, tree-shake, avoid unnecessary geometry/particles/loops. |
| Invented geographic coordinates/boundaries | Clearly illustrative geometry only, labelled as illustrative, never official. |
| Floating-point money errors | Integer-cent storage internally, `toFixed(2)`/rounding for display, DZD only unless verified rate supplied. |
| No backend — data loss on storage clear | Documented as local prototype; architecture prepared for future API/auth integration. |
| Accessibility regressions with RTL + animations | Semantic HTML, focus states, reduced-motion toggle, contrast checks. |

---

## 8. Future integration (architecture prepared, not implemented)

- Real transportation schedules/pricing (train, bus, domestic flight, taxi), accommodation availability, weather, payments.
- Official geographic data providers (updated wilaya/commune datasets).
- Cloud synchronization, user accounts, authentication.
- Real map tiles (OpenStreetMap / others) replacing illustrative 3D geometry.
- API keys via environment variables only — none committed to source.
- International currencies and locales beyond FR/AR/EN.

---

## 9. What is explicitly NOT claimed (product limitations)

No real-time hotel availability, no confirmed reservations, no actual transportation bookings, no live flight prices, no live road traffic, no verified real-time weather, no cloud sync, no real-time payment processing. All costs are estimates labelled as such.

---

## Next step

This plan covers architecture, folder structure, dependencies, data model, implementation stages, risks, localization strategy, and future integration (Prompt 1, items 1–15). **No code has been written yet.** I am waiting for your approval before implementing Stage 1 (Prompt 2).
