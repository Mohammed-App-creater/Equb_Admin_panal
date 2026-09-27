# Equb Admin panel (React + Vite) — owner/admin web UI

Backend: `../Equb_App_Backend` (Django), specifically the `owner_panel` app.

## Stack
React 18, Vite 5, react-router-dom 6, TypeScript, Tailwind 3, zod (`src/schemas/`). Package manager: **pnpm**.

## Key places
- `src/api/axios.ts`: the axios instance with base URL `${VITE_API_BASE_URL}/api/owner`. It adds `Authorization: Token <token>` from `localStorage.token`, and on a 401 it clears the token and redirects to `/#/login`.
- `src/api/*.ts`: one module per domain (equbs, members, payments, lottery, reports, activity, notifications, auth)
- `src/pages/`, `src/components/`, `src/layouts/`, `src/routes/AppRoutes.tsx`, `src/auth/` (AuthContext, ProtectedRoute)

## Commands
- `pnpm dev`, `pnpm build` (runs `tsc` then `vite build`), `pnpm preview`
- `.env.local`: `VITE_API_BASE_URL=http://localhost:8000`

## Notes
- All paths in `src/api/` are relative to `/api/owner`. For example, `/equbs/<id>/payments/<pid>/approve/` maps to the Django `owner_panel/urls.py`.
