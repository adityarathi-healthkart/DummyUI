# Security rules — UI

## Model

The backend owns authentication and authorisation. This UI only reflects the current user's permissions.

Do not invent an authentication method. Ask the user before adding login, token storage, cookies, or auth headers.

## Permissions

Backend flags:

| Flag | UI |
|---|---|
| `can_view` | Show list / detail |
| `can_edit` | Show add / update |
| `can_delete` | Show delete |
| `can_operate` | Show QC, rework, and other production actions |

Hide actions the user cannot perform. Still handle 403 from the API.

## Rules

- Do not treat hidden buttons as access control.
- Do not put secrets, passwords, or tokens in source or logs.
- Do not invent a permissions payload. Ask for the confirmed response shape.
- Inactive or unauthenticated users must not see protected screens once auth exists.
