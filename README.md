# dummy-ui

React UI for dummy moulding reports.

## Prerequisites

- Node.js 22+
- npm
- dummy API on `http://localhost:8080`

## Run locally

```bash
npm install
npm run dev
```

- Vite: `http://localhost:5173`
- Express proxy: `http://localhost:3000`

## Docker

```bash
docker compose up --build
```

UI: `http://localhost:3000`

The container proxies `/api` to `http://host.docker.internal:8080`. Start dummy first.
