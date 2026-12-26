# Decisions

**ADR** means **Architecture Decision Record**: a short note of a lasting choice, why it was made, and what not to undo later.

Append new records at the end. Use slug ids: `ADR-{kebab-topic}`. Do not renumber.

## Index

| ID | Title | Status |
|---|---|---|
| [ADR-feature-folders](#adr-feature-folders) | Organise UI code by feature | Accepted |
| [ADR-backend-api-v1](#adr-backend-api-v1) | Call the Spring Boot API under `/api/v1` | Superseded |
| [ADR-unique-api-path](#adr-unique-api-path) | One unique path per API operation | Accepted |
| [ADR-ui-permissions-display-only](#adr-ui-permissions-display-only) | UI hides actions; backend enforces access | Accepted |
| [ADR-eslint-only](#adr-eslint-only) | Keep ESLint; do not switch linters | Accepted |
| [ADR-ask-before-auth-or-fields](#adr-ask-before-auth-or-fields) | Do not invent auth or API fields | Accepted |
| [ADR-mui-shared-import](#adr-mui-shared-import) | Import MUI from one shared file | Accepted |
| [ADR-tailwind-styling](#adr-tailwind-styling) | Use Tailwind CSS for styling | Accepted |
| [ADR-moulding-feature-folder](#adr-moulding-feature-folder) | Moulding screens live in `src/features/moulding` | Accepted |
| [ADR-routes-file](#adr-routes-file) | Keep route definitions in `src/app/routes.tsx` | Accepted |
| [ADR-moulding-report-api](#adr-moulding-report-api) | Call dummy moulding report APIs under `/api/moulding-reports` | Accepted |
| [ADR-moulding-report-list-order](#adr-moulding-report-list-order) | Default moulding report list order is report date desc, shift desc | Accepted |
| [ADR-show-backend-display-values](#adr-show-backend-display-values) | Show backend-processed values; do not convert them in the UI | Accepted |
| [ADR-create-moulding-report-opens-view](#adr-create-moulding-report-opens-view) | Create opens the saved report view without auto-download | Accepted |
| [ADR-moulding-report-list-pagination](#adr-moulding-report-list-pagination) | List uses backend pagination; result count and page tabs sit above results | Accepted |
| [ADR-utc-storage-ist-display](#adr-utc-storage-ist-display) | Keep ISO dates in state; format display in Asia/Kolkata | Accepted |
| [ADR-vite-path-aliases](#adr-vite-path-aliases) | Resolve `@`, `@shared`, and `@assets` like RetailPosUI | Accepted |
| [ADR-nginx-static-serve](#adr-nginx-static-serve) | Serve the production UI with the RetailPosUI nginx config | Superseded |
| [ADR-express-prod-server](#adr-express-prod-server) | Serve production with Express and property files | Accepted |
| [ADR-vite-env-api-urls](#adr-vite-env-api-urls) | Use RetailPos proxy and API URL keys | Accepted |
| [ADR-axios-api-service](#adr-axios-api-service) | Call dummy APIs with axios and a slim ApiService | Accepted |
| [ADR-vite-pwa](#adr-vite-pwa) | Install dummy-ui as a PWA with vite-plugin-pwa | Accepted |

## ADR-feature-folders

**Status:** Accepted

Code lives by feature: `auth`, `worker`, `machine`, `moulding`. Routes and layout live in `src/app`. Shared UI lives in `src/components`. HTTP lives in `src/api`.

## ADR-backend-api-v1

**Status:** Superseded by [ADR-moulding-report-api](#adr-moulding-report-api)

This UI calls the separate Java 21 Spring Boot API under `/api/v1`. The UI does not talk to MySQL.

## ADR-unique-api-path

**Status:** Accepted

Each backend operation has its own path. The UI calls that unique path. HTTP method is not what distinguishes one action from another.

Examples:

- list: `/api/v1/machines/list`
- view: `/api/v1/machines/{id}/view`
- add: `/api/v1/machines/add`
- update: `/api/v1/machines/{id}/update`
- delete: `/api/v1/machines/{id}/delete`

## ADR-ui-permissions-display-only

**Status:** Accepted

The UI shows only what the current user's permissions allow. Hiding a button is not security. The backend still checks `role_permission`.

## ADR-eslint-only

**Status:** Accepted

Lint with the existing ESLint setup: `npm run lint`. Do not add Oxlint or replace ESLint unless the user asks.

## ADR-ask-before-auth-or-fields

**Status:** Accepted

Do not invent API request/response fields or an authentication method. Ask the user when either is missing.

## ADR-mui-shared-import

**Status:** Accepted

MUI is the component library. Feature, page, and app files import MUI from `src/components/mui` (or `src/components`). They do not import from `@mui/material` directly.

## ADR-tailwind-styling

**Status:** Accepted

Styling uses Tailwind CSS utility classes. Avoid MUI `sx`; use Tailwind `className` instead. Do not add CSS modules, styled-components, or new feature CSS files. Keep MUI component props such as `variant`, `size`, `anchorOrigin`, and `transformOrigin`.

## ADR-moulding-feature-folder

**Status:** Accepted

Moulding screens live in `src/features/moulding`, named after the Moulding menu. Do not put those screens in a generic `production` folder.

## ADR-routes-file

**Status:** Accepted

React Router route definitions live in `src/app/routes.tsx`. `App.tsx` only renders that router. Add new screens by registering them in `routes.tsx`, not by putting `Routes` back in `App.tsx`.

## ADR-moulding-report-api

**Status:** Accepted

dummy-ui moulding report screens call the confirmed dummy paths under `/api/moulding-reports`: `/list`, `/{id}/view`, `/add`, `/{id}/update`, `/{id}/delete`, `/{id}/download`. JSON payloads come from `ApiResponse.data`. Download stays a raw Excel file. Express proxies `/api` to the dummy backend. Do not invent `/api/v1` moulding-report paths while dummy serves `/api/moulding-reports`.

## ADR-moulding-report-list-order

**Status:** Accepted

The moulding report list defaults to `reportDate` descending, then `shift` descending. Create and edit show the backend error when a report already exists for that date and shift.

## ADR-show-backend-display-values

**Status:** Accepted

dummy-ui shows backend values directly. Moulding shift is `Day`/`Night` in dummy JSON and MySQL. Do not convert shift codes in the UI.

## ADR-create-moulding-report-opens-view

**Status:** Accepted

After Generate Moulding Report on `/moulding/create` succeeds, open `/moulding/:id`. Do not auto-download `MouldingReport.xls` on create or edit. Do not show a View saved report button on the create screen. Keep download on the list and view screens.

## ADR-moulding-report-list-pagination

**Status:** Accepted

`/moulding` loads one page from dummy `GET /api/moulding-reports/list` with 1-based `page`, `size`, `sortBy=reportDate`, and `sortDirection=DESC`. Show `Showing X - Y of Z results` and numbered page tabs just above the search results, matching Stock Transfer list layout and implementation, while keeping dummy-ui dashboard styling. Keep rows-per-page under the table. Do not fetch the full list and slice it in the browser.

## ADR-utc-storage-ist-display

**Status:** Accepted

Keep ISO date and timestamp values in state and send ISO to dummy. Format display only in `src/lib/formatDate.ts`. Date-only values show as `Dec 18, 2026` and must not shift. Timestamps show in Asia/Kolkata as `Dec 18, 2026 5:53 PM`. Do not format dates in feature components.

## ADR-vite-path-aliases

**Status:** Accepted

Vite and TypeScript resolve `@` to `src`, `@shared` to `shared`, and `@assets` to `attached_assets`, matching RetailPosUI. Keep the same mappings in `vite.config.ts` and `tsconfig.app.json`. Source imports should use these aliases, for example `@/components/mui`, instead of long relative paths.

## ADR-nginx-static-serve

**Status:** Superseded by [ADR-express-prod-server](#adr-express-prod-server)

dummy-ui first copied RetailPosUI `nginx.conf`. nginx cannot read property files, so production serving moved to Express.

## ADR-express-prod-server

**Status:** Accepted

dummy-ui uses Express for the API proxy in both local and production, matching RetailPosUI. `npm run dev` starts Express and Vite. Vite does not proxy `/api`. Production `npm start` also serves `dist` and falls back to `index.html`. Read `PORT`, `VITE_PROXY_SERVER_URL`, `VITE_PROXY_SERVER_PREFIX`, and `VITE_API_BASE_URL` from `.env.production` or `.env.development`. Do not use nginx for this proxy. Docker uses `Dockerfile` and `docker-compose.yml`.

## ADR-vite-env-api-urls

**Status:** Accepted

Use the RetailPos keys `VITE_PROXY_SERVER_URL`, `VITE_PROXY_SERVER_PREFIX`, and `VITE_API_BASE_URL`. The browser calls `{VITE_PROXY_SERVER_URL}/{VITE_PROXY_SERVER_PREFIX}` when both proxy keys are set. Express proxies that prefix to `VITE_API_BASE_URL`, keeping `/api` because dummy serves `/api/...`. Document the keys in `.env.example`. Load env files in the Express server from `.env.production` / `.env.development`. Do not put secrets in `VITE_*`.

## ADR-axios-api-service

**Status:** Accepted

dummy-ui calls dummy through axios, matching RetailPosUI. Keep the axios instance in `src/api/axios.ts` with `baseURL` resolved from `VITE_PROXY_SERVER_URL`, `VITE_PROXY_SERVER_PREFIX`, and `VITE_API_BASE_URL`. `ApiService` exposes only `get`, `post`, `put`, `delete`, and `downloadBlob`. Unwrap dummy `ApiResponse` in `src/api/client.ts`. Do not add RetailPos auth, warehouse, or idempotency interceptors until the user asks.

## ADR-vite-pwa

**Status:** Accepted

Make dummy-ui installable with `vite-plugin-pwa` and `registerType: 'autoUpdate'`. The plugin creates the manifest and service worker. Enable `devOptions.enabled` so local `npm run dev` also serves them. Keep `public/icon-192.png` and `public/icon-512.png`. Capture `beforeinstallprompt` before React mounts. Show `InstallButton` from `App.tsx` when that event is available. Do not add a hand-written `manifest.json` or `sw.js`.
