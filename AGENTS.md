# Agent guide — dummy-ui (moulding operations)

Read this file first. Then load the matching rule and skill before changing code.

Backend agent docs live in the sibling project `../dummy`. Use them for API and permission facts. Do not invent missing API fields or an authentication method. Ask the user.

The user is a developer with a strong backend Java understanding and hands-on UI experience. Prefer concise technical answers. Show backend-processed data directly. Do not convert, relabel, or otherwise process API values in the UI when dummy can return the display value.

For every dummy-ui task, load dummy agent context first (`../dummy/AGENTS.md`, `../dummy/docs/`, `../dummy/docs/rules/`), then this file and dummy-ui docs. The agentic loop rule lives only in dummy: `../dummy/docs/rules/dummy-agentic-comparison-loop-rules.mdc`. Use it only when the user prompt explicitly mentions `agentic loop`.

## What this project is

React UI for a moulding organisation: departments, workers, machines, moulding types, products, raw materials, and production batches (good, rework, rejected). Users see and do only what their permissions allow. The backend enforces access.

## Load order

1. `docs/ARCHITECTURE.md` — current UI shape and folders
2. `docs/DECISIONS.md` — accepted choices; do not reverse them without a new ADR
3. Rules for the work:
   - React / TypeScript: `docs/rules/react.md`
   - Permissions / session: `docs/rules/security.md`
   - HTTP / API client: `docs/rules/api.md`
4. Skills:
   - New or changed screen: `.agents/skills/add-page/SKILL.md`
   - New or changed HTTP call: `.agents/skills/add-api-call/SKILL.md`
   - Architecture or product choice: `.agents/skills/record-decision/SKILL.md`
5. Agentic loop: **only** when the user prompt explicitly mentions `agentic loop`. Then read `../dummy/docs/rules/dummy-agentic-comparison-loop-rules.mdc`. Do not run that loop on ordinary dummy-ui work.

## Current stack

| Item | Value |
|---|---|
| UI | React 19, TypeScript, Vite, MUI, Tailwind CSS |
| Production serve | Express (`npm start`) proxies `/api` and serves `dist` |
| Package manager | npm |
| Lint | ESLint (`npm run lint`) |
| Backend | Java 21 Spring Boot REST. Moulding reports use `/api/moulding-reports` |
| DB | MySQL, backend only |

## Hard rules

- Organise code by feature.
- Use the minimum code changes for every new change and every bug fix. Do not refactor, rename, or restyle unrelated code.
- Show backend data as returned. Do not map codes to labels in the UI. Example: show `Day`/`Night` from dummy.
- Use strict TypeScript. Do not use `any`.
- Import MUI components only from `@/components/mui` (or `@/components`). Do not import from `@mui/material` in feature or page files.
- Use the path aliases from `tsconfig.app.json` and `vite.config.ts`: `@` → `src`, `@shared` → `shared`, `@assets` → `attached_assets`. Prefer `@/` over long relative imports such as `../../../components/mui`. Same-folder `./` imports may stay relative.
- Use Tailwind CSS for styling. Avoid MUI `sx`; use Tailwind `className` instead. Do not add CSS modules, styled-components, or new plain CSS files for feature styling.
- Handle loading, empty, and error states on every data screen.
- Call APIs only through `src/api`. Use axios and `ApiService` (`get`, `post`, `put`, `delete`, `downloadBlob`). Do not call `fetch` for dummy APIs.
- Hide actions the user cannot perform. The backend still enforces permissions.
- Use unique backend paths (`/list`, `/view`, `/add`, `/update`, `/delete`).
- Do not invent API request/response fields. If a field is not confirmed, ask.
- Do not invent or switch authentication. Ask the user.
- Do not add or switch linters. Keep ESLint unless the user asks.
- Do not test changes yourself (no browser, lint, API call, or other self-check of the change) until the user tells you to.
- Do not compile after code changes (`npm run build`, `tsc`, and similar). The user will check compile themselves.
- Do not add test cases, unit tests, or test files until the user tells you to.
- After a lasting UI decision, update `docs/DECISIONS.md` and `docs/ARCHITECTURE.md`.
- When the user tells you to do something that should apply again later, update this file and the matching rule, ADR, or skill in the same change so similar work follows that instruction.
- Use the dummy agentic comparison loop only when the user prompt explicitly mentions the agentic loop.

## Standing user instructions

- Name the moulding UI feature folder `src/features/moulding`, not `production`.
- Call the screens Moulding Report, not Moulding Batch.
- Keep React Router definitions in `src/app/routes.tsx`.
- Use dashboard styling. Do not copy Stock Transfer List styling. Do not add SCSS.
- Avoid MUI `sx`. Use Tailwind `className` for layout, spacing, and visual styling. Keep MUI component props such as `variant`, `size`, `anchorOrigin`, and `transformOrigin`.
- Reuse dashboard components.
- Create Moulding Report supports repeating Foreman and EIC rows, with Foreman and EIC side by side on desktop.
- dummy-ui must not invent API fields or an auth method. Read dummy DTOs once they exist. Backend moulding-report paths currently live under `/api/moulding-reports`.
- Do not add dummy or dummy-ui security / login / permission work until the user asks. Backend moulding-report APIs are open for now.
- dummy JSON APIs return `ApiResponse` (`success`, `data`, `error`, `timestamp`). Use `data` for the payload. Do not wrap Excel downloads. Show `error.message` as returned; dummy appends `(correlationId: {traceId})` to that message.
- dummy-ui moulding report screens call `/moulding-reports/list`, `/{id}/view`, `/add`, `/{id}/update`, `/{id}/delete`, and `/{id}/download`. Browser API base is `VITE_PROXY_SERVER_URL` + `VITE_PROXY_SERVER_PREFIX` when both are set, otherwise `VITE_API_BASE_URL`. Express proxies `VITE_PROXY_SERVER_PREFIX` to `VITE_API_BASE_URL`. Do not add a Vite `/api` proxy. Keep these keys in `.env.example`. Do not put secrets in `VITE_*`.
- Show the moulding report list by `reportDate` desc, then `shift` desc. Load `/moulding` from backend pagination (`page`, `size`) and default sort `reportDate` `DESC`. Put the result count and page tabs just above the search results, using the Stock Transfer layout and implementation way, and keep dummy-ui dashboard styling. Keep the rows-per-page control under the table. If create or update hits an existing date and shift, show the backend error `A moulding report already exists for this date and shift`.
- Search on `/moulding` must reload the list even when the filters did not change. Copy the current filters into applied state so a second Search click does not leave the spinner on.
- After Generate Moulding Report on `/moulding/create`, open the saved report view. Do not auto-download the Excel sheet. Do not show a View saved report button on that screen. Download stays on list and view.
- Moulding shift in dummy-ui is `Day`/`Night`, matching dummy JSON and MySQL.
- Keep ISO date and timestamp values in state and send ISO to the API. Format dates only through `src/lib/formatDate.ts`. Date-only values display as `Dec 18, 2026` and must not shift. Timestamps display in Asia/Kolkata as `Dec 18, 2026 5:53 PM`.
- Vite path aliases: `@` → `src`, `@shared` → `shared`, `@assets` → `attached_assets`. Keep the same mappings in `tsconfig.app.json`. Use `@/` in source imports, for example `@/components/mui`, `@/lib`, `@/api`, and `@/features/moulding`.
- Production uses Express like RetailPosUI: `server/` serves `dist`, proxies `VITE_PROXY_SERVER_PREFIX` to `VITE_API_BASE_URL`, and reads those keys from `.env.production` / `.env.development`. Do not use nginx for the dummy-ui proxy. Docker uses `Dockerfile` and `docker-compose.yml`.
- Keep dummy-ui installable as a PWA with `vite-plugin-pwa`. The plugin writes the manifest and service worker. Do not add a hand-written `manifest.json` or `sw.js`. Keep `icon-192.png` and `icon-512.png` in `public/`. Enable `devOptions.enabled` so `npm run dev` also serves the manifest and service worker. Capture `beforeinstallprompt` in `src/lib/pwaInstall.ts` before React mounts. Show `InstallButton` from `src/components/InstallButton.tsx` in `App.tsx`.
- UI and backend: do not test changes yourself until the user says to. Do not compile after changes; the user will check. Do not add test cases until the user says to. Use the dummy agentic comparison loop only when the prompt mentions it.

## Target layout

```
src/
├── app/            # routes, layout, providers
├── features/
│   ├── auth/
│   ├── worker/
│   ├── machine/
│   └── moulding/
├── components/     # shared UI
├── api/            # API client and error handling
├── lib/            # helpers
├── App.tsx
└── main.tsx
```

`App.tsx` renders the router. Route definitions live in `src/app/routes.tsx`. Home is `/`. The Moulding Report list is `/moulding`. Create Moulding Report is `/moulding/create`. View is `/moulding/:id`. Edit is `/moulding/:id/edit`.
