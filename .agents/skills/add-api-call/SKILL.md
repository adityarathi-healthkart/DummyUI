---
name: add-api-call
description: Adds a typed dummy-ui API client function for a confirmed dummy backend path. Use when the UI must list, view, add, update, delete, or operate on moulding data.
---

# Add API call

## Before coding

1. Read `AGENTS.md`, `docs/rules/api.md`, `docs/rules/security.md`.
2. Confirm the unique backend path. Moulding reports use `/api/moulding-reports/list`, `/{id}/view`, `/add`, `/{id}/update`, `/{id}/delete`, and `/{id}/download`. List is paginated: send `page`, `size`, `sortBy`, and `sortDirection`, and read `reports` plus the page totals from `data`.
3. Confirm request and response fields. If they are not confirmed, ask the user. Do not invent fields.
4. Confirm the authentication method before attaching credentials. If it is not confirmed, ask.

## Build

1. Add or reuse types next to the API function or in the feature folder.
2. Put the HTTP call in `src/api` and use `ApiService` (`get`, `post`, `put`, `delete`, `downloadBlob`). Do not use `fetch`. Import it from `@/api`.
3. Map errors to a typed failure the UI can show.
4. Call the function from the feature page or hook, not from a shared dumb component.

## Paths

- list: `/{resource}/list`
- view: `/{resource}/{id}/view`
- add: `/{resource}/add`
- update: `/{resource}/{id}/update`
- delete: `/{resource}/{id}/delete`
- download: `/{resource}/{id}/download`

Use the confirmed dummy prefix. Client paths are relative to the resolved API base (`VITE_PROXY_SERVER_URL` + `VITE_PROXY_SERVER_PREFIX`, else `VITE_API_BASE_URL`). Moulding reports are `/moulding-reports` under that prefix, which dummy serves as `/api/moulding-reports`.

## Done when

- The call uses a confirmed path and confirmed fields
- The UI handles loading and error states
- Do not lint, build, or test until the user asks
