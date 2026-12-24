---
name: add-page
description: Adds or changes a dummy-ui React page in the correct feature folder, with typed props and loading, empty, and error states. Use when the user asks for a new screen, route, or page in the moulding UI.
---

# Add page

## Before coding

1. Read `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/rules/react.md`, `docs/rules/security.md`.
2. Put the page in the right feature:
   - login / session → `src/features/auth`
   - departments / workers → `src/features/worker`
   - machines / moulding types → `src/features/machine`
   - moulding reports / moulding screens → `src/features/moulding`
3. Register the route in `src/app/routes.tsx`.
4. If the page needs data, follow `add-api-call` first. If the API shape is unknown, ask the user.

## Build

1. Typed page or feature component. No `any`.
2. Use MUI components imported from `@/components/mui` or `@/components`. Do not import from `@mui/material`. Use `@/` aliases instead of long relative imports.
3. Style with Tailwind CSS `className` utilities. Avoid MUI `sx`.
4. Load data through `src/api`.
5. Render loading, empty, error, and success states.
6. Hide add / edit / delete / operate actions the user cannot perform.
7. Keep shared widgets in `src/components`.

## Done when

- The page lives in the correct feature folder
- Loading, empty, and error states exist
- Do not lint, build, or test until the user asks
