# Kan Frontend

React frontend for your Spring backend API.

## Run

1. Install Node.js 20+ (npm included).
2. Copy `.env.example` to `.env` (optional if backend is on `http://localhost:8080`).
3. Run:

```bash
npm install
npm run dev
```

## Stack

- Vite + React + TypeScript
- React Router (`react-router-dom`)
- MUI (`@mui/material`)

## Features

- Pages-based architecture: `pages`, `components`, `api`, `types`, `hooks`
- Auth flow: login/register/logout via `/api/auth/*`
- Listings: search/filter/pagination + valuation endpoint
- My listings: edit + delete with full form
- Create listing: full payload form
- Admin panel:
  - user edit form (`PATCH /api/admin/users/{id}`)
  - user disable (`DELETE /api/admin/users/{id}`)
  - listing moderation approve/reject with reason
