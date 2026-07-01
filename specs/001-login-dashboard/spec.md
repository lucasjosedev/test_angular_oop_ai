# Feature Specification: Login & Dashboard Pages

**Feature Branch**: `001-login-dashboard`  
**Created**: 2026-07-01  
**Status**: Draft  
**Input**: User description: "generate a login page with a input component for email and password, a button component, a service to login (now mock validation) and a dashboard page that just show a title"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - User Logs In Successfully (Priority: P1)

A user navigates to the login page, enters their email and password, clicks the login button, and is redirected to the dashboard page where they see a welcome title.

**Why this priority**: This is the core flow of the feature — without successful login, the user cannot reach the dashboard. It establishes the primary value proposition.

**Independent Test**: Can be fully tested by navigating to `/login`, entering valid credentials, clicking login, and observing redirection to `/dashboard` with the title displayed. This delivers the complete login-to-dashboard experience as a single testable flow.

**Acceptance Scenarios**:

1. **Given** the user is on the login page, **When** they enter a valid email and password and click the login button, **Then** they are redirected to the dashboard page
2. **Given** the user is on the login page, **When** they enter valid credentials and press Enter, **Then** the form submits and they are redirected to the dashboard

---

### User Story 2 - User Sees Validation Feedback (Priority: P1)

A user interacts with the login form and receives clear visual feedback about required fields, input format requirements, and form validity before attempting to submit.

**Why this priority**: Form validation is essential for usability. Users must understand what is expected of them and receive immediate feedback if they make mistakes, preventing confusion and failed submissions.

**Independent Test**: Can be fully tested by loading the login page and observing that the login button is disabled until both fields contain valid input. This delivers the form interaction experience independently of the actual authentication logic.

**Acceptance Scenarios**:

1. **Given** the login page is loaded, **When** both email and password fields are empty, **Then** the login button is disabled
2. **Given** the user types an invalid email format (e.g., "not-an-email"), **When** they move focus away from the email field, **Then** they see a validation error message
3. **Given** the user has filled both fields with valid input, **When** they look at the login button, **Then** the button is enabled and clickable

---

### User Story 3 - User Sees Error on Failed Login (Priority: P2)

A user enters incorrect credentials, submits the form, and sees a clear error message indicating the login failed, remaining on the login page to try again.

**Why this priority**: Error handling is critical for a good user experience. Users who mistype their credentials need clear feedback so they can correct their input without confusion.

**Independent Test**: Can be fully tested by entering invalid credentials (wrong email/password combination), clicking login, and observing an error message displayed on the same page with no navigation. This delivers the error-handling flow independently.

**Acceptance Scenarios**:

1. **Given** the user has entered incorrect credentials, **When** they click the login button, **Then** an error message appears (e.g., "Invalid email or password") and the user stays on the login page
2. **Given** an error message is displayed from a previous failed attempt, **When** the user starts typing in either field, **Then** the error message is cleared

---

### User Story 4 - User Views Dashboard (Priority: P1)

After successful authentication, the user lands on the dashboard page which displays a prominent page title confirming they have logged in.

**Why this priority**: The dashboard is the destination of the login flow. Without it, the login action has no meaningful outcome for the user.

**Independent Test**: Can be fully tested by completing the login flow and observing that the dashboard page renders with the correct title. This delivers the final destination of the user journey.

**Acceptance Scenarios**:

1. **Given** the user has successfully logged in, **When** they arrive at the dashboard, **Then** they see a page title (e.g., "Dashboard" or "Welcome")
2. **Given** the user is on the dashboard, **When** they refresh the page, **Then** they are redirected back to the login page (no persistent session)

---

### Edge Cases

- What happens when the user submits the form with only one field filled? (Button should remain disabled)
- What happens when the user pastes text with leading/trailing spaces into the email field? (Should be trimmed)
- What happens when the user rapidly double-clicks the login button? (Should prevent duplicate submission)
- What happens when the user navigates directly to `/dashboard` without logging in? (Should redirect to login page)

## Requirements *(mandatory)*

### Component Tree & Hierarchy

```
AppComponent (root)
└── <router-outlet>
    ├── LoginPageComponent          (route: /login)
    │   ├── AppInputComponent       (email field — type="email")
    │   ├── AppInputComponent       (password field — type="password")
    │   └── AppButtonComponent      (submit button — label: "Login")
    │
    └── DashboardPageComponent      (route: /dashboard)
        └── (inline title heading)
```

### UI Component Breakdown

**AppInputComponent** (reusable):
- Purpose: Generic text input field with label, validation state, and error messaging
- Props/Inputs: `label` (string), `type` (email | password | text), `placeholder` (string), `disabled` (boolean), `required` (boolean), `validationMessage` (string)
- Outputs: `valueChange` — emits the current field value on each keystroke
- States: default (empty), focused, filled, invalid (with error message), disabled
- This component does NOT own its own validation logic — it receives validation state and messages from the parent form

**AppButtonComponent** (reusable):
- Purpose: Clickable button with label and disabled state
- Props/Inputs: `label` (string), `disabled` (boolean), `type` (submit | button)
- Outputs: `click` — emits when button is clicked (only if not disabled)
- States: enabled, disabled (greyed out, non-interactive)

**LoginPageComponent**:
- Purpose: Orchestrates the login form using AppInputComponent and AppButtonComponent
- Owns form state (email value, password value, form validity, submission state)
- Validates email format (standard email pattern with @ and domain)
- Validates that both fields are non-empty
- Calls LoginService on submit
- Displays error message on login failure
- Navigates to `/dashboard` on login success
- States: form input (idle), submitting (button shows loading state), error (message displayed), success (navigates away)

**DashboardPageComponent**:
- Purpose: Simple page displaying a title confirming successful login
- States: loaded (displays title)
- Redirects to `/login` if user is not authenticated

### Data Flow & State Management

```
LoginPageComponent
    │
    ├── holds local form state:
    │     ├── email: string
    │     ├── password: string
    │     ├── isSubmitting: boolean
    │     ├── errorMessage: string | null
    │     └── isFormValid: boolean (derived: email non-empty && password non-empty)
    │
    └── calls ──► LoginService
                      │
                      ├── login(email, password): Observable<LoginResult>
                      │     └── returns { success: boolean, message: string }
                      │
                      └── isLoggedIn(): boolean  (simple getter for auth state)
```

**State ownership**: Authentication state lives in the LoginService as a simple private boolean flag (`isAuthenticated`). No external state management library is needed. The flag is set to `true` on successful login and never persisted (resets on page refresh).

**Route guards**: A simple guard checks `LoginService.isLoggedIn()` — if false, redirects to `/login`. This protects the `/dashboard` route.

### Route Design

| Path | Component | Auth Required | Description |
|------|-----------|---------------|-------------|
| `/login` | LoginPageComponent | No | Login form page (default/landing page) |
| `/dashboard` | DashboardPageComponent | Yes | Post-login dashboard |
| `**` (wildcard) | Redirect to `/login` | — | Unknown routes redirect to login |

- The app default route (`/` or empty path) redirects to `/login`
- Navigating directly to `/dashboard` without authentication redirects to `/login`

### Mock Authentication Service Interface

The LoginService provides:

- **`login(email: string, password: string): Observable<LoginResult>`**
  - Accepts email and password strings
  - Returns an observable emitting a `LoginResult` object
  - On valid credentials: `{ success: true, message: 'Login successful' }`
  - On invalid credentials: `{ success: false, message: 'Invalid email or password' }`
  - Simulates a network delay (e.g., 500-1000ms) before returning result

- **`isLoggedIn(): boolean`**
  - Returns `true` if a successful login has occurred in the current session
  - Returns `false` if no login has occurred or on page refresh

- **`logout(): void`**
  - Resets the authentication state to logged-out
  - Future-proof method for expanding the feature

**Mock credentials** (hardcoded for development):
- Email: `admin@example.com`
- Password: `password123`

Any other combination is rejected with `success: false`.

### Functional Requirements

- **FR-001**: Login page MUST display an email input field and a password input field and a login button
- **FR-002**: Email input MUST use the reusable AppInputComponent with type set to "email"
- **FR-003**: Password input MUST use the reusable AppInputComponent with type set to "password", and MUST mask the entered text
- **FR-004**: Login button MUST use the reusable AppButtonComponent and MUST be disabled when either email or password field is empty
- **FR-005**: Login button MUST show a loading/disabled state while the login request is in progress
- **FR-006**: Login form MUST validate that the email contains a standard email format (text@domain.tld)
- **FR-007**: Login form MUST display inline validation errors for invalid email format
- **FR-008**: LoginService MUST accept email and password as parameters and return a `LoginResult` observable with `success` (boolean) and `message` (string)
- **FR-009**: LoginService MUST accept `admin@example.com` / `password123` as valid mock credentials
- **FR-010**: LoginService MUST simulate a network delay before returning the result
- **FR-011**: On login failure, the login page MUST display a user-facing error message (e.g., "Invalid email or password")
- **FR-012**: On login failure, the user MUST remain on the login page with their form input preserved
- **FR-013**: On login success, the user MUST be redirected to the dashboard page
- **FR-014**: On login success, LoginService MUST internally track the authenticated session state
- **FR-015**: Error message from a previous failed attempt MUST be cleared when the user modifies either input field
- **FR-016**: Dashboard page MUST display a page title (e.g., "Dashboard" or "Welcome, [user]")
- **FR-017**: Navigating to `/dashboard` without being authenticated MUST redirect to `/login`
- **FR-018**: Navigating to an unknown route MUST redirect to `/login`
- **FR-019**: The login form MUST prevent duplicate submission while a request is in progress
- **FR-020**: Page refresh when on the dashboard MUST redirect back to the login page (no persistent session)

### Key Entities

- **User**: Represents the person attempting to log in. Key attributes: email (unique identifier), password (submitted for verification). No persistence — exists only as transient form data.
- **LoginResult**: Represents the outcome of an authentication attempt. Attributes: `success` (boolean indicating whether the credentials were valid), `message` (human-readable result description).
- **AuthSession**: Represents the current logged-in state. Attribute: `isAuthenticated` (boolean, lives in memory for the current page session only). Not persisted across page refreshes.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user with valid credentials can complete the full login flow (navigate from login page to dashboard) in under 3 seconds total interaction time
- **SC-002**: The login button remains disabled until both email and password fields contain non-empty, valid input — verified by manual test
- **SC-003**: Invalid credentials produce a clear error message visible on the same page within 2 seconds of submission (including mock network delay)
- **SC-004**: Navigating to `/dashboard` without logging in always redirects back to `/login` — verified by manual test
- **SC-005**: Navigation from login to dashboard after successful login completes in under 500ms (not counting mock network delay)
- **SC-006**: Both reusable components (AppInputComponent, AppButtonComponent) can be instantiated independently in other parts of the application without modification

## Assumptions

- The application uses Angular 17+ standalone component architecture (based on existing project setup)
- Styling follows the project's existing SASS conventions (`.sass` files, component-scoped styles)
- The application uses Angular Router for navigation (already configured in project)
- Mock credentials (`admin@example.com` / `password123`) are for development only and will be replaced with real authentication later
- No user registration, password reset, or "remember me" functionality is in scope
- No persistent session storage (localStorage, cookies, tokens) — auth state is in-memory only
- The login page is the default landing page (unauthenticated users always start here)
- The app has no user roles or permissions — only authenticated vs. unauthenticated states
- The project uses SCSS/SASS for component styling (consistent with existing `app.component.sass`)
- No third-party UI library is needed — all components are custom-built
- The mock network delay in LoginService is set to a reasonable value (e.g., 500-800ms) for realistic UX testing
