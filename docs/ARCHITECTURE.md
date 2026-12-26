# Architecture — dummy-ui

## Purpose

Browser UI for moulding operations. It talks to the sibling Spring Boot API in `../dummy`. MySQL is used only by the backend.

## Runtime

```
Browser → React page → feature UI → src/api → /api/moulding-reports → Spring Boot → MySQL
                         ↘ permission flags hide actions
```

The backend is the source of truth for data and access. The UI does not grant permissions.

## Stack

- React 19, TypeScript, Vite
- MUI components, imported from `src/components/mui`
- Tailwind CSS for styling. Avoid MUI `sx`; use Tailwind `className` instead
- npm
- ESLint (`npm run lint`)
- Build: `npm run build` (`tsc -b && vite build`)
- Env: `.env.example` lists `VITE_PROXY_SERVER_URL`, `VITE_PROXY_SERVER_PREFIX`, and `VITE_API_BASE_URL`. `.env.development` / `.env.production` hold public defaults.
- API proxy: Express reads those files and proxies `/{VITE_PROXY_SERVER_PREFIX}` to `VITE_API_BASE_URL`. Vite does not proxy `/api`.
- Production serve: Express `npm start` serves `dist` with React Router fallback
- PWA: `vite-plugin-pwa` generates the manifest and service worker, including during `npm run dev` (`devOptions.enabled`). Icons live in `public/`. `src/lib/pwaInstall.ts` captures `beforeinstallprompt` before React mounts. `InstallButton` is shown from `App.tsx` when that event is available.

## Folder roles

| Path | Role |
|---|---|
| `src/app` | Routes, layout, providers |
| `src/features/auth` | Login and session UI, after the auth method is confirmed |
| `src/features/worker` | Departments and workers |
| `src/features/machine` | Machines and moulding types |
| `src/features/moulding` | Moulding Report list and related moulding screens |
| `src/components` | Shared presentational UI |
| `src/components/mui.ts` | Single re-export of MUI components |
| `src/api` | Axios client, `ApiService`, base URL, error mapping |
| `server` | Express production server, env load, `/api` proxy, static `dist` |
| `src/lib` | Small helpers with no UI, including `formatDate.ts` |
| `shared` | Root shared modules, imported as `@shared` |
| `attached_assets` | Static assets, imported as `@assets` |

Keep feature code inside its feature folder. Shared widgets go in `src/components`. Vite and TypeScript resolve `@` to `src`, `@shared` to `shared`, and `@assets` to `attached_assets`. Source imports use these aliases, for example `@/components/mui`.

## Screens to support

- Departments
- Workers
- Machines
- Moulding types
- Products
- Raw materials
- Production batches, including good, rework, and rejected pieces
- Moulding Report list (`/moulding`)
- Create Moulding Report (`/moulding/create`)

## Backend contract (known)

- Moulding report APIs:
  - `GET /api/moulding-reports/list`
  - `GET /api/moulding-reports/{id}/view`
  - `POST /api/moulding-reports/add`
  - `PUT /api/moulding-reports/{id}/update`
  - `DELETE /api/moulding-reports/{id}/delete`
  - `GET /api/moulding-reports/{id}/download`
- Other resources, when APIs exist, keep one unique path per operation (`/list`, `/view`, `/add`, `/update`, `/delete`)
- Permission flags on the backend: `can_view`, `can_edit`, `can_delete`, `can_operate`

JSON APIs return `ApiResponse`: `{ success, data, error: { code, message }, timestamp }`. Payload fields live in `data`. Excel `/download` is a raw file. Other request/response field names must match dummy DTOs. Do not invent them. Show backend values as returned. Moulding shift is `Day`/`Night`. Date and timestamp payloads stay ISO-8601. Display uses `src/lib/formatDate.ts`: date-only `Dec 18, 2026`, timestamps in Asia/Kolkata as `Dec 18, 2026 5:53 PM`.

Authentication method is not confirmed. Ask the user before adding login storage, headers, or cookies.

## Current code

- `src/main.tsx` mounts `App` inside `AppProviders` (MUI theme)
- `src/components/mui.ts` is the only MUI import surface
- Tailwind is loaded from `src/tailwind.css`
- `src/App.tsx` renders `AppRouter` from `src/app/routes.tsx`
- Route table lives in `src/app/routes.tsx`
- `/` is the Home dashboard
- `/moulding` lists one backend page from `GET /api/moulding-reports/list`. Search uses `machineCode`, `machineType`, `shift`, `reportDate`, and `createdAt`. The list sends 1-based `page`, `size`, and default sort `reportDate` `DESC`. Result count and page tabs sit above the table; rows-per-page stays under the table. Default list order is `reportDate` desc, then `shift` desc.
- `/moulding/create` saves with `POST /api/moulding-reports/add`, then opens `/moulding/:id`. It does not auto-download `MouldingReport.xls`.
- `/moulding/:id` loads `GET /api/moulding-reports/{id}/view`.
- `/moulding/:id/edit` updates with `PUT /api/moulding-reports/{id}/update`.
- List actions also call download and delete.

## UI permission display

| Path suffix | Flag | UI effect |
|---|---|---|
| `/list`, `/view` | `can_view` | Show the screen or row |
| `/add`, `/update` | `can_edit` | Show add / edit actions |
| `/delete` | `can_delete` | Show delete |
| `/qc`, `/rework`, production actions | `can_operate` | Show operate actions |

If the flag is missing, hide the action. A 403 from the API is still possible and must be shown as an error.
