# Crowd Management System

Web dashboard for monitoring venue occupancy, footfall, dwell time, demographics, and entry/exit logs. Built with React, TypeScript, and Vite.

## Getting Started

Requires Node.js 20+.

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173` and sign in. Use **Start simulation** in the profile menu to trigger backend test events if needed.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check with `tsc --noEmit` and build to `dist/` |
| `npm run preview` | Serve the production build locally |

### Environment Variables

| Variable | Description |
| --- | --- |
| `VITE_API_ORIGIN` | Backend origin proxied for `/api` and `/socket.io` in development |
| `VITE_USE_MOCK` | Set to `true` to use built-in mock data (`false` by default) |

## Features

- **Overview (`/`)**: Live occupancy count, daily footfall, average dwell time, day-over-day comparison, hourly occupancy trend, and gender demographics breakdown.
- **Crowd Entries (`/entries`)**: Server-side paginated entry/exit table (10 rows per page).
- **Live Updates**: Socket.IO integration for live occupancy counts and an alerts drawer with unread status and severity badges.
- **Timezone & Localization**: Date ranges and timestamps formatted in the selected site's timezone, with English (`LTR`) and Arabic (`RTL`) support.
- **Authentication**: Route protection backed by `sessionStorage` bearer tokens and automatic session clearing on `401` responses.

## Project Structure

```text
src/
  api/          API client, endpoint/payload mapping, types, and mock data
  components/   Reusable UI components and chart views (CSS Modules)
  context/      Auth, site selection, Socket.IO state, and language providers
  hooks/        Shared metric query hook
  pages/        Login, Dashboard, and Entries views
  styles/       Global styles and CSS custom properties
  utils/        Site-timezone date helpers, pagination, and translations
```