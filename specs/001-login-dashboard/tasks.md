---
description: "Implementation tasks for Login & Dashboard feature (001-login-dashboard)"
---

# Tasks: Login & Dashboard Pages

**Feature Branch**: `001-login-dashboard`
**Created**: 2026-07-01
**Status**: Draft

**Input Documents**:
- `specs/001-login-dashboard/spec.md` — User stories, acceptance criteria, component hierarchy
- `specs/001-login-dashboard/plan.md` — Tech stack, file list, implementation details, test strategy

**Tech Stack**: Angular 17.1 (standalone components), TypeScript ~5.3.2, SASS, Jasmine/Karma, RxJS ~7.8
**Project Prefix**: `app` (e.g., `AppInputComponent`, `AppButtonComponent`)

---

## Extension Hooks

**Optional Pre-Hook**: git
Command: `/speckit.git.commit`
Description: Auto-commit before task generation

Prompt: Commit outstanding changes before task generation?
To execute: `/speckit.git.commit`

---

## Tasks Table

| ID | Phase | Description | Dependencies | Status | Files |
|----|-------|-------------|--------------|--------|-------|
| T001 | 1 Foundation | Create `AppInputComponent` — standalone reusable input with `@Input()` for label, type, placeholder, disabled, required, validationMessage; `@Output()` valueChange. No validation logic — pure presentational. | — | ✅ done | `src/app/shared/app-input.component.ts` |
| T002 | 1 Foundation | Create `AppInputComponent` template — label, input element with event bindings for `(input)`, `(focus)`, `(blur)`; conditional error message div powered by CSS classes (`.focused`, `.filled`, `.invalid`, `.disabled`). | T001 | ✅ done | `src/app/shared/app-input.component.html` |
| T003 | 1 Foundation | Create `AppInputComponent` styles — SASS for input-group states: default, focused (border highlight), filled (value present), invalid (red border + error text), disabled (greyed out). | T001 | ✅ done | `src/app/shared/app-input.component.sass` |
| T004 | 1 Foundation | [P] Create `AppButtonComponent` — standalone reusable button with `@Input()` for label, disabled, type; `@Output()` click that only fires when not disabled. | — | ✅ done | `src/app/shared/app-button.component.ts` |
| T005 | 1 Foundation | Create `AppButtonComponent` template — `<button>` element with dynamic `[disabled]` and `[type]` bindings, CSS class toggle for `.disabled` state. | T004 | ✅ done | `src/app/shared/app-button.component.html` |
| T006 | 1 Foundation | Create `AppButtonComponent` styles — SASS for enabled state (normal clickable) and disabled state (greyed out, `pointer-events: none`, reduced opacity). | T004 | ✅ done | `src/app/shared/app-button.component.sass` |
| T007 | 1 Foundation | Create shared barrel export — re-export `AppInputComponent` and `AppButtonComponent` for clean imports. | T001, T004 | ✅ done | `src/app/shared/index.ts` |
| T008 | 2 Service Layer | Create `LoginService` — `@Injectable({providedIn:'root'})` with private `#isAuthenticated` flag. Methods: `login(email, password): Observable<LoginResult>` (mock delay 500-800ms, valid creds: admin@example.com/password123), `isLoggedIn(): boolean`, `logout(): void`. Export `LoginResult` interface. | — | ✅ done | `src/app/services/login.service.ts` |
| T009 | 2 Service Layer | Create `LoginService` unit tests — test valid login returns `{success:true}`, invalid login returns `{success:false}`, `isLoggedIn()` state before/after login, `logout()` resets state, delay simulation via `fakeAsync`/`tick`. | T008 | ✅ done | `src/app/services/login.service.spec.ts` |
| T010 | 2 Service Layer | Create services barrel export — re-export `LoginService` and `LoginResult` interface. | T008 | ✅ done | `src/app/services/index.ts` |
| T011 | 3 Routing & Guards | Create `AuthGuard` — functional `CanActivateFn` that injects `LoginService` and `Router`. Returns `true` if logged in, otherwise returns `router.parseUrl('/login')`. | T008 | ✅ done | `src/app/guards/auth.guard.ts` |
| T012 | 4 Page Components | [P] [US1] Create `LoginPageComponent` TypeScript — standalone component importing `AppInputComponent`, `AppButtonComponent`, `Router`, `LoginService`, `NgIf`/`@if`. Local state: email, password, isSubmitting, errorMessage, emailTouched. Computed: `isFormValid` (email non-empty && password non-empty && valid format), `emailValidationMessage`. Methods: onEmailChange (trims, clears error), onPasswordChange (clears error), onEmailBlur (sets touched), onSubmit (checks isFormValid/isSubmitting, calls loginService, navigates to /dashboard on success, sets errorMessage on failure with `take(1)`). Email regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. | T007, T008 | ✅ done | `src/app/login/login-page.component.ts` |
| T013 | 4 Page Components | [US1] Create `LoginPageComponent` template — two `<app-input>` instances (email type="email", password type="password"), one `<app-button>` with label "Login", conditional error message block, `@if` for submitting state. Wire up `(valueChange)`, `(blur)`, `(click)` events. | T012 | ✅ done | `src/app/login/login-page.component.html` |
| T014 | 4 Page Components | [US1] Create `LoginPageComponent` styles — SASS for login form layout (centered card, max-width 400px, input stack spacing), error message styling (red, below button), submitting state (reduced opacity on button). | T012 | ✅ done | `src/app/login/login-page.component.sass` |
| T015 | 4 Page Components | [P] [US4] Create `DashboardPageComponent` TypeScript — standalone component with inline template rendering `<h1>Dashboard</h1>` and welcome paragraph. No complex state. Auth protection delegated to route guard. | T011 | ✅ done | `src/app/dashboard/dashboard-page.component.ts` |
| T016 | 4 Page Components | [US4] Create `DashboardPageComponent` template — `<div class="dashboard-container">` with `<h1>Dashboard</h1>` and `<p>Welcome! You have successfully logged in.</p>`. | T015 | ✅ done | `src/app/dashboard/dashboard-page.component.html` |
| T017 | 4 Page Components | [US4] Create `DashboardPageComponent` styles — SASS for centered dashboard layout, heading typography, optional welcome message styling. | T015 | ✅ done | `src/app/dashboard/dashboard-page.component.sass` |
| T018 | 4 Page Components | Update `AppRoutes` — add routes: `{path:'', redirectTo:'/login', pathMatch:'full'}`, `{path:'login', component:LoginPageComponent}`, `{path:'dashboard', component:DashboardPageComponent, canActivate:[authGuard]}`, `{path:'**', redirectTo:'/login'}`. Import `LoginPageComponent`, `DashboardPageComponent`, `authGuard`. | T011, T012, T015 | ✅ done | `src/app/app.routes.ts` |
| T019 | 4 Page Components | [US1] Create `LoginPageComponent` unit tests — TestBed with mocked `LoginService` and `Router`. Test: button disabled when fields empty, button enabled with valid input, email validation error on blur with invalid email, valid credentials navigate to /dashboard, invalid credentials show error message, error clears on typing, duplicate submission prevention (isSubmitting flag). | T014 | ✅ done | `src/app/login/login-page.component.spec.ts` |
| T020 | 4 Page Components | [US4] Create `DashboardPageComponent` unit tests — TestBed setup, test component renders "Dashboard" heading, test welcome message displays. | T017 | ✅ done | `src/app/dashboard/dashboard-page.component.spec.ts` |
| T021 | 5 Shell Updates | Replace `app.component.html` placeholder content — remove all Angular starter template SVG, social links, `<style>` block, and pill-group. Keep only `<router-outlet />` as the sole content. Move essential global styles to `app.component.sass`. | T018 | ✅ done | `src/app/app.component.html` |
| T022 | 5 Shell Updates | Clean up `app.component.sass` — add minimal layout reset: `:host` with font-family (Inter), box-sizing, `min-height: 100vh`, `display: block`. Remove Angular starter specific styles (`.angular-logo`, `.pill-group`, `.social-links`, etc.). | T021 | ✅ done | `src/app/app.component.sass` |
| T023 | 6 Integration & Verification | Run `ng build` — verify compilation succeeds with no errors. Fix any TypeScript, template, or style compilation issues. | T022, T018, T021 | ✅ done | _(build output)_ |
| T024 | 6 Integration & Verification | Run `ng test` — verify all test suites pass (LoginService, LoginPageComponent, DashboardPageComponent). Ensure Karma runs without failures. | T023, T009, T019, T020 | ✅ done | _(test results)_ |

---

## Story-to-Task Mapping

| User Story | Priority | Tasks | Files |
|------------|----------|-------|-------|
| US1: User Logs In Successfully | P1 | T012, T013, T014, T018, T019 | `src/app/login/login-page.component.ts`, `.html`, `.sass`; `src/app/app.routes.ts`; `src/app/login/login-page.component.spec.ts` |
| US2: User Sees Validation Feedback | P1 | T001, T002, T003, T012, T014, T019 | `src/app/shared/app-input.component.ts`, `.html`, `.sass`; `src/app/login/login-page.component.ts`, `.sass`; `src/app/login/login-page.component.spec.ts` |
| US3: User Sees Error on Failed Login | P2 | T012, T013, T014, T019 | `src/app/login/login-page.component.ts`, `.html`, `.sass`; `src/app/login/login-page.component.spec.ts` |
| US4: User Views Dashboard | P1 | T011, T015, T016, T017, T018, T020 | `src/app/guards/auth.guard.ts`; `src/app/dashboard/dashboard-page.component.ts`, `.html`, `.sass`; `src/app/app.routes.ts`; `src/app/dashboard/dashboard-page.component.spec.ts` |

---

## Phase Dependencies

```
Phase 1: Foundation
  ├── T001 (AppInput TS) → T002 (HTML) → T003 (SASS)
  └── T004 (AppButton TS) → T005 (HTML) → T006 (SASS)
       └── T007 (barrel export)
              │
Phase 2: Service Layer    ◄──── can start in parallel with Phase 1
  ├── T008 (LoginService)
  ├── T009 (tests) ──────── depends on T008
  └── T010 (barrel)
         │
Phase 3: Routing & Guards ◄──── depends on T008
  └── T011 (AuthGuard)
         │
Phase 4: Page Components  ◄──── depends on T007, T008, T011
  ├── T012 (LoginPage TS) ──► T013 (HTML) ──► T014 (SASS)
  ├── T015 (DashPage TS) ───► T016 (HTML) ──► T017 (SASS)
  ├── T018 (Routes) ──────── depends on T011, T012, T015
  ├── T019 (LoginPage tests)
  └── T020 (DashPage tests)
         │
Phase 5: Shell Updates    ◄──── depends on T018
  ├── T021 (app.component.html)
  └── T022 (app.component.sass)
         │
Phase 6: Integration      ◄──── depends on all previous
  ├── T023 (ng build)
  └── T024 (ng test)
```

---

## User Story Independent Test Criteria

| User Story | Independent Test |
|------------|-----------------|
| **US1** — Login Success (P1) | Navigate to `/login`, enter `admin@example.com` / `password123`, click Login, observe redirect to `/dashboard` with "Dashboard" heading visible. |
| **US2** — Validation Feedback (P1) | Navigate to `/login`, observe Login button disabled with empty fields. Enter invalid email ("not-an-email"), tab away, see "Please enter a valid email address" error. Enter valid email + password, observe button becomes enabled. |
| **US3** — Error on Failed Login (P2) | Navigate to `/login`, enter wrong credentials (e.g., `wrong@email.com` / `wrongpass`), click Login, observe "Invalid email or password" error displayed on same page. Error clears when typing in either field. |
| **US4** — Dashboard View (P1) | After successful login flow (US1), observe `/dashboard` renders with "Dashboard" heading and welcome message. Refresh page — redirects back to `/login` (no persistent session). |

---

## Parallel Execution Opportunities

```bash
# Phase 1 — Create AppInput and AppButton in parallel:
Task: T001 "Create AppInputComponent TypeScript"
Task: T004 "Create AppButtonComponent TypeScript"

# Phase 4 — Create LoginPage and DashboardPage TS files in parallel:
Task: T012 "[US1] Create LoginPageComponent TypeScript"
Task: T015 "[US4] Create DashboardPageComponent TypeScript"

# Phase 4 — Create page tests in parallel:
Task: T019 "[US1] Create LoginPageComponent unit tests"
Task: T020 "[US4] Create DashboardPageComponent unit tests"

# Phase 6 — Verification tasks are sequential (build → test)
```

---

## Implementation Strategy

### MVP Scope (User Story 1 + User Story 4)
The minimal viable product delivers the core login-to-dashboard flow:
1. Complete **Phase 1** (Foundation — shared components)
2. Complete **Phase 2** (Service Layer)
3. Complete **Phase 3** (AuthGuard)
4. Complete **Phase 4** (Pages — T012 through T020)
5. Complete **Phase 5** (Shell)
6. Complete **Phase 6** (Verification)
7. **STOP and VALIDATE**: Test US1 + US4 independently

**Result**: User can log in with valid credentials and see the dashboard. Forms have full validation and error handling.

### Incremental Delivery
| Increment | Stories | Value Delivered |
|-----------|---------|-----------------|
| MVP (Inc 1) | US1 + US4 | Core login-to-dashboard flow works |
| Inc 2 | US2 | Poor UX eliminated — validation feedback guides user |
| Inc 3 | US3 | Error handling complete — user knows when login fails |
| Final | Polish | Shell cleaned up, tests verified, build green |

### Sequential Execution Order (Recommended for single developer)
```
T001 → T002 → T003 → T004 → T005 → T006 → T007  (Phase 1)
T008 → T009 → T010                                (Phase 2)
T011                                               (Phase 3)
T012 → T013 → T014 → T015 → T016 → T017 → T018
  → T019 → T020                                   (Phase 4)
T021 → T022                                        (Phase 5)
T023 → T024                                        (Phase 6)
```

---

## Notes

- Tests are **included** as explicitly requested in the implementation plan's testing strategy (Section 8 of plan.md).
- All tasks are independently actionable — each specifies exact files to create/modify.
- Story labels `[US1]`, `[US2]`, `[US3]`, `[US4]` in task descriptions map to the user stories from `spec.md`.
- `[P]` marker indicates tasks that can run in parallel (different files, no dependencies on each other).
- The Angular project uses **standalone components** (no NgModules), SASS styles, and Jasmine/Karma testing framework.
- LoginService uses **ECMAScript private fields** (`#isAuthenticated`) for true encapsulation.
- Auth state is **in-memory only** — no localStorage, cookies, or tokens. Page refresh resets session (FR-020).
- Mock credentials: `admin@example.com` / `password123` (for development only).

---

## Extension Hooks

**Optional Hook**: git
Command: `/speckit.git.commit`
Description: Auto-commit after task generation

Prompt: Commit task changes?
To execute: `/speckit.git.commit`
