# React / TypeScript rules

## Stack

- React 19, TypeScript, Vite
- MUI for components
- Tailwind CSS for styling
- npm scripts: `npm run lint`, `npm run build`, `npm run dev`, `npm start`

## Structure

- Organise by feature under `src/features/`
- Routes, layout, and providers live in `src/app`
- Shared UI lives in `src/components`
- Import aliases: `@` is `src`, `@shared` is `shared`, `@assets` is `attached_assets`
- Use `@/` for imports from `src`, for example `@/components/mui`, `@/lib`, and `@/api`. Use `@shared` and `@assets` for those roots. Do not use long relative paths such as `../../../components/mui`. Same-folder `./` imports may stay relative
- Pages compose feature components. Keep fetch logic out of presentational components.

## TypeScript

- Strict TypeScript. Do not use `any`.
- Type props, API results, and state.
- Prefer explicit return types on exported functions.

## UI states

Every screen that loads data must handle:

- loading
- empty
- error
- success

Do not leave a blank page while a request is in flight or after it fails.

## Components

- Function components only
- One main component per file
- Use MUI components for UI controls (`Button`, `TextField`, `Table`, and so on)
- Import MUI only from `@/components/mui` or `@/components`
- Do not import from `@mui/material` in feature, page, or app files
- Keep domain names already used by the product: worker, machine, moulding type, batch
- Show backend values as returned. Do not convert codes to labels in the UI.
- Format dates only in `src/lib/formatDate.ts`. Keep ISO values in state. Date-only values must not shift. Timestamps display in Asia/Kolkata.
- Production copy uses good, rework, and rejected pieces unless the user confirms different labels
- Moulding Report list shows backend page data. Put the result count and page tabs above the search results. Keep dummy-ui dashboard styling; do not copy Stock Transfer visual styling.

## Styling

- Use Tailwind CSS utility classes for layout, spacing, and visual styling
- Avoid MUI `sx`. Use Tailwind `className` instead
- Do not add feature CSS modules, styled-components, or new plain CSS files
- Keep global Tailwind import in `src/tailwind.css`
- Keep MUI component props such as `variant`, `size`, `anchorOrigin`, and `transformOrigin`; do not replace those with `sx`

## Done when

Stop after the code change. Do not run `npm run lint` or `npm run build`, and do not test the screen, until the user asks.
