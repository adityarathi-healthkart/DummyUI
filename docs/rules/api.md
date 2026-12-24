# API rules — UI

## Client

- All HTTP goes through `src/api`
- Confirmed dummy moulding-report paths live under `/api/moulding-reports`
- Client calls use `/moulding-reports/...` under the resolved API base
- If `VITE_PROXY_SERVER_URL` and `VITE_PROXY_SERVER_PREFIX` are both set, the base is `{VITE_PROXY_SERVER_URL}/{VITE_PROXY_SERVER_PREFIX}`. Otherwise use `VITE_API_BASE_URL`
- Express proxies `VITE_PROXY_SERVER_PREFIX` to `VITE_API_BASE_URL` (dummy backend)
- Local `npm run dev` starts Express and Vite
- Production Express reads `.env.production`
- Do not add a Vite `/api` proxy
- Keep the keys in `.env.example`. `VITE_*` is baked into the browser bundle. Do not put secrets there.
- HTTP goes through axios (`src/api/axios.ts`) and `ApiService`. Use only `get`, `post`, `put`, `delete`, and `downloadBlob`.
- Feature code calls typed API functions. Components do not call axios or `fetch` directly.
- Import API helpers with `@/api`, not a long relative path.

## Paths

Use the backend unique path for each operation:

- `/list`, `/view` for reads
- `/add`, `/update` for writes
- `/delete` for deletes
- `/qc`, `/rework` for production actions

Do not call two operations on the same path.

## Types

- Type every request and response
- Use only confirmed backend fields
- If a field name or shape is unknown, ask the user. Do not guess.
- dummy JSON APIs return `ApiResponse`: `success`, `data`, `error.code`, `error.message`, `timestamp`. Read payload from `data`. Excel download stays a raw file.
- Moulding report list `data` is a page object: `reports`, `currentPage`, `pageSize`, `totalElements`, `totalPages`, `first`, `last`. Send 1-based `page` and `size`, plus optional `sortBy` and `sortDirection`.
- Show `error.message` as returned. dummy appends `(correlationId: {traceId})` to that message.
- Show other payload fields as returned. Moulding `shift` is `Day` or `Night`.
- Date and timestamp API values stay ISO-8601. Display formatting happens only in `src/lib/formatDate.ts`.

## Errors

Map HTTP failures in `src/api` and show them on the screen:

- 400 validation
- 401 / 403 auth or permission
- 404 missing record
- network / 500 unexpected failure

## Auth transport

Authentication method is not decided. Do not add Bearer tokens, cookies, or custom headers until the user confirms the method.
