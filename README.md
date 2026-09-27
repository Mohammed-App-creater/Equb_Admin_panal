# Equb Owner Admin Panel

Web dashboard for equb owners/admins: manage equbs, members, payments, lottery rounds, payouts, reports and notifications. Talks to the Django backend (`../Equb_App_Backend`) through its `/api/owner/` routes.

## Stack
React 18, Vite 5, TypeScript, react-router-dom 6 (hash router), Tailwind CSS 3 (PostCSS), axios, zod, react-hot-toast.

## Run locally
```bash
pnpm install
cp .env.local.example .env.local   # then set VITE_API_BASE_URL
pnpm dev                            # http://localhost:3000
```
`VITE_API_BASE_URL` is the backend origin (e.g. `http://localhost:8000`). The app appends `/api/owner` itself.

## Build
```bash
pnpm build      # runs tsc, then vite build -> dist/
pnpm preview
```
Deploy `dist/` as a static site. The app uses a hash router, so no server rewrite rules are needed. Set `VITE_API_BASE_URL` in the hosting provider's environment to the production API origin.
