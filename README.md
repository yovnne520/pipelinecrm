# PipelineCRM — Sales Pipeline Dashboard

A sales pipeline dashboard built with **React 18 + Vite + Tailwind CSS**, presented in an editorial layout: cream paper background, serif display type, hairline rules instead of heavy card borders. It demonstrates a kanban deal flow, team performance reporting, and role-scoped admin controls.

**Live demo:** [Open PipelineCRM](https://analyticspro-dashboard.app.workbuddy.host/crm/index.html?sharecode=TDRTRW74MF)

> The demo is hosted behind an access code, which the link above already includes. Use **View pipeline** or **Enter as admin** on the landing page for a one-click tour.

---

## Features

**Landing page**
- Editorial hero, feature summary, pricing note
- One-click demo entry, sign-in route

**Authentication (simulated)**
- Email-based sign-in with two seeded roles
- Session persisted in `localStorage` and restored on reload
- Guarded routes — unauthenticated visitors are redirected to `/login`

**Kanban pipeline**
- Four stages: Discovery → Proposal → Negotiation → Won
- Deal cards showing company, contact, deal value and owner
- Stage advancement in one click, with a permission check per role
- Filter the board by stage

**Reporting**
- Weighted pipeline totals and per-stage breakdown
- Team leaderboard ranked by closed value
- Recent activity feed with call and email events

**Admin console**
- Cross-owner view of every deal
- Rep list with role badges and per-rep totals
- Access restricted to `role === 'admin'`

**Row-level scoping**
- Members see only deals they own and can only advance their own cards
- Admins see and can move everything

**Bilingual UI**
- English and Simplified Chinese, toggled from the header
- Language choice persisted in `localStorage`

---

## Demo accounts

Password is not validated in the demo — any value works.

| Email | Role |
|---|---|
| `alex@demo.com` | member |
| `jordan@demo.com` | admin |

Sign in as the member first to see the restricted board, then as the admin to see the full pipeline.

---

## Tech stack

| Layer | Choice |
|---|---|
| UI | React 18 — function components and hooks |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router 6 (`HashRouter`) |
| Type | Playfair Display for display headings, system sans for UI |
| State | `useState` + `localStorage` |

No drag-and-drop library — stage transitions are explicit, permission-checked actions rather than pointer gestures, which keeps the flow usable by keyboard.

---

## Project structure

```
.
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src
    ├── main.jsx      # root render + router
    ├── index.css     # Tailwind layers, type scale, colour tokens
    └── App.jsx       # components, routes, seed data, i18n
```

`App.jsx` holds the application: icon set, design tokens (`C`), seeded deals and stages, the `DealCard` component, and the four route-level views (`Landing`, `Login`, `Dashboard`, `Admin`).

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview  # serve the production build
```

Node 18 or newer is recommended.

---

## Notes and scope

- **No backend.** Deals, stages and activity are seeded in the client and held in `localStorage`.
- **Authentication is simulated.** No password check, no server session.
- **Stage changes are local.** Nothing is persisted to a server, so clearing `localStorage` restores the seed data.
- **No email or calendar integration.** Activity entries are illustrative.

A production build would move the deal store behind an API, enforce owner scoping server-side, and replace local stage transitions with optimistic mutations plus conflict handling.

---

© 2026 Fen Yin
