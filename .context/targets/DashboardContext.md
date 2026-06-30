---
name: DashboardContext
extends: ComponentContext
description: Task-critical rules for dashboard feature.
---

# Target: Dashboard

## State & Data Contracts
- No API calls. Static title displayed.
- Route: `/dashboard` — protected by `authGuard` (checks `AuthService.isLoggedIn()`).

## Technical Boundaries
- Dashboard component in `src/app/dashboard/`.
- Must redirect to `/login` if user is not authenticated.

## Verification
- `ng build` succeeds.
