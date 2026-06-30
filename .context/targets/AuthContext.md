---
name: AuthContext
extends: ServiceContext
description: Task-critical rules for authentication feature.
---

# Target: Auth

## State & Data Contracts
- `LoginRequest`: `{ email: string; password: string }`
- `LoginResponse`: `{ success: boolean; message: string; user?: { name: string } }`
- Mock validation: email must include `@`, password >= 6 chars; hardcoded valid pair: `admin@test.com` / `123456`.

## Technical Boundaries
- AuthService in `src/app/auth/services/auth.service.ts`.
- Login page in `src/app/auth/login/`.
- Components under `src/app/shared/components/`.

## Verification
- `ng build` succeeds.
