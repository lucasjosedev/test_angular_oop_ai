# Implementation Plan: Login & Dashboard Pages

**Feature Branch**: `001-login-dashboard`
**Plan Created**: 2026-07-01
**Status**: Approved

---

## 1. Implementation Approach (High-Level Strategy)

### Architecture
- **Standalone components** (Angular 17.1) — no NgModules. Each component is `standalone: true` and imports its dependencies directly.
- **Component tree** matches the spec: `AppComponent → <router-outlet> → LoginPageComponent | DashboardPageComponent`
- **Reusable UI primitives**: `AppInputComponent` and `AppButtonComponent` are generic, reusable, and placed in a `shared/` directory so they can be consumed by any future feature.
- **Service layer**: `LoginService` is a tree-shakable `providedIn: 'root'` service. It holds in-memory auth state (no persistence). A separate `AuthGuard` (functional route guard) protects the `/dashboard` route.
- **State management**: No external library. Local form state in `LoginPageComponent`, auth flag in `LoginService`.

### File Organisation
```
src/app/
├── app.component.ts              (updated — replace placeholder HTML)
├── app.component.html            (updated — clean router-outlet shell)
├── app.component.sass            (updated — minimal global layout)
├── app.routes.ts                 (updated — add login, dashboard, wildcard)
├── app.config.ts                 (unchanged — already has provideRouter)
├── shared/
│   ├── app-input.component.ts
│   ├── app-input.component.html
│   ├── app-input.component.sass
│   ├── app-button.component.ts
│   ├── app-button.component.html
│   ├── app-button.component.sass
│   └── index.ts                  (barrel export)
├── login/
│   ├── login-page.component.ts
│   ├── login-page.component.html
│   ├── login-page.component.sass
│   └── login-page.component.spec.ts
├── dashboard/
│   ├── dashboard-page.component.ts
│   ├── dashboard-page.component.html
│   ├── dashboard-page.component.sass
│   └── dashboard-page.component.spec.ts
├── services/
│   ├── login.service.ts
│   ├── login.service.spec.ts
│   └── index.ts
└── guards/
    └── auth.guard.ts
```

### Data Flow
```
LoginPageComponent (local form state)
  │  email: string
  │  password: string
  │  isSubmitting: boolean
  │  errorMessage: string | null
  │  isFormValid: computed (email non-empty && password non-empty)
  │
  ├──► AppInputComponent (email)    ← @Input() label, type, placeholder, disabled, required, validationMessage
  │     └──► @Output() valueChange ──► parent updates email
  │
  ├──► AppInputComponent (password) ← @Input() label, type, placeholder, disabled, required, validationMessage
  │     └──► @Output() valueChange ──► parent updates password
  │
  └──► AppButtonComponent           ← @Input() label, disabled, type
        └──► @Output() click ──► parent calls loginService.login()
                │
                ▼
          LoginService.login(email, password): Observable<LoginResult>
                │
                ├── success=true  ──► navigate to /dashboard
                └── success=false ──► set errorMessage, clear on next keystroke
```

---

## 2. File Creation / Modification List

| # | Action | File Path | Purpose |
|---|--------|-----------|---------|
| 1 | **CREATE** | `src/app/shared/app-input.component.ts` | Reusable input component |
| 2 | **CREATE** | `src/app/shared/app-input.component.html` | Input template |
| 3 | **CREATE** | `src/app/shared/app-input.component.sass` | Input styles |
| 4 | **CREATE** | `src/app/shared/app-button.component.ts` | Reusable button component |
| 5 | **CREATE** | `src/app/shared/app-button.component.html` | Button template |
| 6 | **CREATE** | `src/app/shared/app-button.component.sass` | Button styles |
| 7 | **CREATE** | `src/app/shared/index.ts` | Barrel exports for shared components |
| 8 | **CREATE** | `src/app/services/login.service.ts` | Authentication service |
| 9 | **CREATE** | `src/app/services/login.service.spec.ts` | Service unit tests |
| 10 | **CREATE** | `src/app/services/index.ts` | Barrel exports for services |
| 11 | **CREATE** | `src/app/guards/auth.guard.ts` | Route guard for auth |
| 12 | **CREATE** | `src/app/login/login-page.component.ts` | Login page component |
| 13 | **CREATE** | `src/app/login/login-page.component.html` | Login page template |
| 14 | **CREATE** | `src/app/login/login-page.component.sass` | Login page styles |
| 15 | **CREATE** | `src/app/login/login-page.component.spec.ts` | Login page tests |
| 16 | **CREATE** | `src/app/dashboard/dashboard-page.component.ts` | Dashboard component |
| 17 | **CREATE** | `src/app/dashboard/dashboard-page.component.html` | Dashboard template |
| 18 | **CREATE** | `src/app/dashboard/dashboard-page.component.sass` | Dashboard styles |
| 19 | **CREATE** | `src/app/dashboard/dashboard-page.component.spec.ts` | Dashboard tests |
| 20 | **MODIFY** | `src/app/app.routes.ts` | Add login, dashboard, wildcard routes |
| 21 | **MODIFY** | `src/app/app.component.html` | Replace placeholder content with `<router-outlet />` |
| 22 | **MODIFY** | `src/app/app.component.sass` | Clean up, keep minimal layout reset |

---

## 3. Task Breakdown

### Phase 1: Foundation (Shared Components)

**Task 1.1 — Create `AppInputComponent`**
- File: `src/app/shared/app-input.component.ts`
- Standalone component with `imports: [FormsModule]` (for `[(ngModel)]`-like behavior via `(input)` event + `[value]` binding)
- Inputs: `label: string`, `type: InputType` (`'email' | 'password' | 'text'`), `placeholder: string`, `disabled: boolean`, `required: boolean`, `validationMessage: string`
- Output: `valueChange = new EventEmitter<string>()`
- Template: `<label>{{ label }}</label><input [type]="type" ... (input)="onInput($event)" />` + conditional error message
- Styles: `.sass` file with states for default, focused, filled, invalid, disabled
- *No validation logic in the component* — it is a pure presentational component

**Task 1.2 — Create `AppButtonComponent`**
- File: `src/app/shared/app-button.component.ts`
- Standalone component
- Inputs: `label: string`, `disabled: boolean`, `type: ButtonType` (`'submit' | 'button'`)
- Output: `click = new EventEmitter<void>()`
- Template: `<button [disabled]="disabled" [type]="type" (click)="onClick()">{{ label }}</button>`
- Styles: `.sass` with enabled / disabled states
- Prevents click emission when disabled (the button's native behavior already does this, but we reinforce it)

**Task 1.3 — Create barrel export**
- File: `src/app/shared/index.ts`
- Export both components for cleaner imports

### Phase 2: Service Layer

**Task 2.1 — Create `LoginService`**
- File: `src/app/services/login.service.ts`
- Injectable with `providedIn: 'root'`
- Private field `#isAuthenticated = false` (ECMAScript private field)
- Methods:
  - `login(email: string, password: string): Observable<LoginResult>` — validates against hardcoded credentials (`admin@example.com` / `password123`), introduces simulated delay (500-800ms), returns `{ success, message }`
  - `isLoggedIn(): boolean` — returns `#isAuthenticated`
  - `logout(): void` — sets `#isAuthenticated = false`
- `LoginResult` interface: `{ success: boolean; message: string }`
- Use `of()` from RxJS combined with `delay()` for mock network latency

**Task 2.2 — Create service tests**
- File: `src/app/services/login.service.spec.ts`
- Test valid login returns `{ success: true, message: 'Login successful' }`
- Test invalid login returns `{ success: false, message: 'Invalid email or password' }`
- Test `isLoggedIn()` returns `false` before any login
- Test `isLoggedIn()` returns `true` after successful login
- Test `logout()` resets state
- Test simulated delay (use fakeAsync/tick)

### Phase 3: Routing & Guards

**Task 3.1 — Create `AuthGuard`**
- File: `src/app/guards/auth.guard.ts`
- Functional guard: `export const authGuard: CanActivateFn = (...) => { ... }`
- Injects `LoginService` and `Router`
- If `loginService.isLoggedIn()` returns `true`: return `true` (allow navigation)
- Otherwise: return `router.parseUrl('/login')` (redirect)

**Task 3.2 — Update `AppRoutes`**
- File: `src/app/app.routes.ts`
- Add routes:
  ```ts
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginPageComponent },
  { path: 'dashboard', component: DashboardPageComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
  ```

### Phase 4: Page Components

**Task 4.1 — Create `LoginPageComponent`**
- File: `src/app/login/login-page.component.ts`
- Standalone, imports: `[AppInputComponent, AppButtonComponent, Router, NgIf]` (or use `@if` control flow)
- Local state:
  - `email = ''`
  - `password = ''`
  - `isSubmitting = false`
  - `errorMessage: string | null = null`
  - `emailTouched = false` (to show email validation after blur)
  - Computed `isFormValid`: email non-empty && password non-empty
  - Computed `emailValidationMessage`: if emailTouched && email is non-empty but invalid format → show error
- Email format validation: simple regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Methods:
  - `onEmailChange(value: string)` — update email, clear errorMessage
  - `onPasswordChange(value: string)` — update password, clear errorMessage
  - `onEmailBlur()` — set `emailTouched = true`
  - `onSubmit()` — if isFormValid && !isSubmitting, set isSubmitting=true, call loginService.login(), handle result
  - `clearError()` — set `errorMessage = null`
- On successful login: `router.navigate(['/dashboard'])`
- On failed login: set `errorMessage`, set `isSubmitting = false`

**Task 4.2 — Create dashboard component**
- File: `src/app/dashboard/dashboard-page.component.ts`
- Standalone, simpler component
- Displays a welcome heading
- Can retrieve email from LoginService if we want a personalized greeting (optional enhancement)

**Task 4.3 — Create page tests**
- `login-page.component.spec.ts`:
  - Test button is disabled when fields are empty
  - Test email validation error appears on blur with invalid email
  - Test button is enabled with valid email and non-empty password
  - Test on submit with valid credentials navigates to dashboard
  - Test on submit with invalid credentials shows error message
  - Test error message clears when user types in a field
  - Test duplicate submission prevention (button disabled while submitting)
- `dashboard-page.component.spec.ts`:
  - Test component renders title
  - Test redirect to login if not authenticated (via guard — tested at guard level, but we can also test component renders as expected)

### Phase 5: Shell Updates

**Task 5.1 — Update AppComponent template**
- Replace all placeholder SVG/HTML content with just `<router-outlet />`
- Clean up embedded `<style>` block — move relevant styles to `app.component.sass`

**Task 5.2 — Update AppComponent styles**
- Minimal reset in `app.component.sass` (body font, centering etc.)

### Phase 6: Integration & Verification

**Task 6.1 — Verify build**
- Run `ng build` and fix any compilation errors
- Run `ng test` and verify all tests pass

**Task 6.2 — Manual verification**
- `ng serve` and navigate to `http://localhost:4200`
- Verify redirect from `/` to `/login`
- Verify form with empty fields shows disabled button
- Verify entering invalid email shows validation error on blur
- Verify entering `admin@example.com` / `password123` and clicking Login navigates to Dashboard
- Verify entering wrong credentials shows error message
- Verify navigating to `/dashboard` without login redirects to `/login`
- Verify navigating to `/bad-url` redirects to `/login`
- Verify dashboard shows title after successful login
- Verify page refresh on dashboard redirects to `/login` (no session persistence)

---

## 4. Component Design Details

### 4.1 AppInputComponent

```typescript
// Inputs
label: string;
type: 'email' | 'password' | 'text';
placeholder: string;
disabled: boolean;
required: boolean;
validationMessage: string;

// Outputs
valueChange: EventEmitter<string> = new EventEmitter<string>();

// Template (pseudo)
//   <div class="input-group" [class.focused]="focused" [class.filled]="!!value" [class.invalid]="!!validationMessage" [class.disabled]="disabled">
//     <label>{{ label }}</label>
//     <input [type]="type" [placeholder]="placeholder" [disabled]="disabled" [required]="required"
//            [value]="value" (input)="onInput($event)" (focus)="focused = true" (blur)="focused = false" />
//     @if (validationMessage) {
//       <span class="error-message">{{ validationMessage }}</span>
//     }
//   </div>

// States handled via CSS classes:
// - Default: no special class
// - Focused: .focused (input is :focus)
// - Filled: .filled (value is non-empty)
// - Invalid: .invalid (validationMessage is truthy)
// - Disabled: .disabled (disabled input)
```

### 4.2 AppButtonComponent

```typescript
// Inputs
label: string;
disabled: boolean;
type: 'submit' | 'button';

// Outputs
click: EventEmitter<void> = new EventEmitter<void>();

// Template
//   <button [disabled]="disabled" [type]="type" (click)="onClick()" class="app-button" [class.disabled]="disabled">
//     {{ label }}
//   </button>

// States:
// - Enabled: normal clickable button
// - Disabled: greyed out, pointer-events: none
```

### 4.3 LoginPageComponent

```typescript
// State
email = '';
password = '';
isSubmitting = false;
errorMessage: string | null = null;
emailTouched = false;

// Computed
get isFormValid(): boolean {
  return this.email.trim().length > 0 && this.password.length > 0 && this.isEmailValid(this.email);
}

get emailValidationMessage(): string | null {
  if (!this.emailTouched || this.email.length === 0) return null;
  return this.isEmailValid(this.email) ? null : 'Please enter a valid email address';
}

// Methods
onEmailChange(value: string): void {
  this.email = value;
  this.errorMessage = null;  // FR-015
}

onPasswordChange(value: string): void {
  this.password = value;
  this.errorMessage = null;  // FR-015
}

onEmailBlur(): void {
  this.emailTouched = true;
}

onSubmit(): void {
  if (!this.isFormValid || this.isSubmitting) return;  // FR-019
  this.isSubmitting = true;
  this.loginService.login(this.email.trim(), this.password)
    .pipe(take(1))
    .subscribe(result => {
      this.isSubmitting = false;
      if (result.success) {
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = result.message;  // FR-011
      }
    });
}

private isEmailValid(email: string): boolean {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email.trim());
}
```

### 4.4 DashboardPageComponent

```typescript
// Simple component
// Template:
//   <div class="dashboard-container">
//     <h1>Dashboard</h1>
//     <p>Welcome! You have successfully logged in.</p>
//   </div>
//
// No complex state or logic.
// Auth protection is handled by the route guard.
```

---

## 5. Service Design

### LoginService Interface

```typescript
export interface LoginResult {
  success: boolean;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class LoginService {
  #isAuthenticated = false;

  login(email: string, password: string): Observable<LoginResult> {
    const isValid = email === 'admin@example.com' && password === 'password123';
    const result: LoginResult = isValid
      ? { success: true, message: 'Login successful' }
      : { success: false, message: 'Invalid email or password' };

    return of(result).pipe(delay(this.#randomDelay()));
  }

  isLoggedIn(): boolean {
    return this.#isAuthenticated;
  }

  logout(): void {
    this.#isAuthenticated = false;
  }

  #randomDelay(): number {
    return 500 + Math.random() * 300;  // 500-800ms
  }
}
```

### LoginService Test Plan

| Test | Description |
|------|-------------|
| Valid credentials | Call `login('admin@example.com', 'password123')`, expect `{ success: true, message: 'Login successful' }` |
| Invalid email | Call `login('wrong@example.com', 'password123')`, expect `{ success: false, message: 'Invalid email or password' }` |
| Invalid password | Call `login('admin@example.com', 'wrong')`, expect `{ success: false, message: 'Invalid email or password' }` |
| Both invalid | Call `login('x@y.com', 'wrong')`, expect `{ success: false, message: 'Invalid email or password' }` |
| `isLoggedIn` before login | Expect `false` |
| `isLoggedIn` after login | Expect `true` |
| `logout()` | After successful login, call `logout()`, expect `isLoggedIn()` returns `false` |
| Delay simulation | Verify the observable emits (use `fakeAsync` + `tick`) rather than a real delay |

---

## 6. Route Configuration

```typescript
// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { LoginPageComponent } from './login/login-page.component';
import { DashboardPageComponent } from './dashboard/dashboard-page.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginPageComponent },
  { path: 'dashboard', component: DashboardPageComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
];
```

**Route behavior summary:**
| Path | Component | Guard | Behavior |
|------|-----------|-------|----------|
| `/` | — | — | Redirects to `/login` |
| `/login` | `LoginPageComponent` | — | Login page |
| `/dashboard` | `DashboardPageComponent` | `authGuard` | Redirects to `/login` if not authenticated |
| `**` (wildcard) | — | — | Redirects to `/login` |

---

## 7. Auth Guard

```typescript
// src/app/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../services/login.service';

export const authGuard: CanActivateFn = () => {
  const loginService = inject(LoginService);
  const router = inject(Router);

  if (loginService.isLoggedIn()) {
    return true;
  }

  return router.parseUrl('/login');
};
```

**Why functional guard**: Angular 17+ promotes functional guards over class-based guards. Since this has no complex dependencies beyond injection, a function is simpler and more idiomatic.

---

## 8. Testing Strategy

### Test Categories

**Unit Tests — Services:**
- `login.service.spec.ts` — Validate credential matching, state transitions, delay simulation

**Unit Tests — Components:**
- `app-input.component.spec.ts` — Verify inputs propagate to template, output emits on input, validation message renders
- `app-button.component.spec.ts` — Verify label renders, click emits, disabled state prevents click
- `login-page.component.spec.ts` (detailed below)
- `dashboard-page.component.spec.ts` — Verify title renders

**Unit Tests — Guards:**
- `auth.guard.spec.ts` — Test with `LoginService` mocked, verify `true` when logged in, `UrlTree` when not

### LoginPageComponent Test Specifications

| # | Test Description | Covers |
|---|-----------------|--------|
| 1 | Button is disabled when email and password are empty | FR-004, US-2 |
| 2 | Button becomes enabled when both fields have valid input | FR-004, US-2 |
| 3 | Email validation error appears on blur with invalid email | FR-007, US-2 |
| 4 | No validation error for valid email | US-2 |
| 5 | Clicking login with invalid form does nothing | FR-019 |
| 6 | Login with valid credentials navigates to /dashboard | US-1, FR-013 |
| 7 | Login with invalid credentials shows error message | US-3, FR-011 |
| 8 | Error message clears when user starts typing | FR-015, US-3 |
| 9 | Login button shows loading state during submission | FR-005 |
| 10 | Double-click prevention — only one request during submission | FR-019 |

### Test Setup Pattern (using Angular TestBed)

```typescript
// Standard pattern for each component spec:
beforeEach(async () => {
  await TestBed.configureTestingModule({
    imports: [ComponentUnderTest],  // standalone component
  }).compileComponents();
});
```

### Mocking Strategy
- `LoginService` should be mocked in component tests via Angular's dependency injection:
  ```typescript
  const mockLoginService = {
    login: jasmine.createSpy('login').and.returnValue(of({ success: true, message: 'OK' })),
    isLoggedIn: jasmine.createSpy('isLoggedIn').and.returnValue(false),
    logout: jasmine.createSpy('logout'),
  };
  TestBed.configureTestingModule({
    imports: [LoginPageComponent],
    providers: [{ provide: LoginService, useValue: mockLoginService }],
  });
  ```
- `Router` can be injected as-is or mocked using `RouterTestingModule` equivalent. In standalone mode, use `provideRouter([])` or mock `Router` with `navigate: jasmine.createSpy('navigate')`.

---

## 9. Design Decisions & Trade-offs

| Decision | Rationale |
|----------|-----------|
| **Standalone components** | Follows Angular 17+ best practices and existing project setup |
| **No NgModule** | Project uses `bootstrapApplication` + standalone; adding a module would be inconsistent |
| **Functional auth guard** | Angular 17+ idiomatic; simpler than class-based guards |
| **SASS `.sass`** | Consistent with project config (`"style": "sass"` and `"inlineStyleLanguage": "sass"`) |
| **Template-driven vs Reactive forms** | Spec says local string state, not FormGroup; simpler for two fields |
| **ECMAScript private fields (`#`)** | True hard privacy, aligned with modern TypeScript |
| **RxJS `Observable`** | Consistent with Angular ecosystem and spec requirement |
| **In-memory auth only** | Spec explicitly says no localStorage/cookies, session resets on refresh |
| **Shared components in `shared/`** | Clean separation, easy to find for other features |

---

## 10. Edge Cases & How They Are Handled

| Edge Case | Handling |
|-----------|----------|
| Empty email and password | Button disabled (FR-004) |
| Invalid email format | Validation error on blur (FR-007) |
| Whitespace in email | Trimming before validation and submission |
| Double-click login | `isSubmitting` flag prevents concurrent requests (FR-019) |
| Navigate directly to `/dashboard` | AuthGuard redirects to `/login` (FR-017) |
| Navigate to unknown route | Wildcard route redirects to `/login` (FR-018) |
| Page refresh on dashboard | Auth state lost (in-memory), guard redirects to `/login` (FR-020) |
| Typing after error | Clears error message (FR-015) |
| One field filled, other empty | Button remains disabled |

---

## 11. File Paths Quick Reference

```
NEW FILES:
  src/app/shared/app-input.component.ts
  src/app/shared/app-input.component.html
  src/app/shared/app-input.component.sass
  src/app/shared/app-button.component.ts
  src/app/shared/app-button.component.html
  src/app/shared/app-button.component.sass
  src/app/shared/index.ts
  src/app/services/login.service.ts
  src/app/services/login.service.spec.ts
  src/app/services/index.ts
  src/app/guards/auth.guard.ts
  src/app/login/login-page.component.ts
  src/app/login/login-page.component.html
  src/app/login/login-page.component.sass
  src/app/login/login-page.component.spec.ts
  src/app/dashboard/dashboard-page.component.ts
  src/app/dashboard/dashboard-page.component.html
  src/app/dashboard/dashboard-page.component.sass
  src/app/dashboard/dashboard-page.component.spec.ts

MODIFIED FILES:
  src/app/app.routes.ts
  src/app/app.component.html
  src/app/app.component.sass
```

---

*End of Plan*
