---
name: ComponentContext
extends: BaseContext
description: Architectural rules for creating or modifying UI components.
---

# UI Component Context

## Structure
- Generate components with Angular CLI: `ng generate component path/to/name`.
- Use standalone components (default in Angular 17+); avoid NgModules unless required.
- Use kebab-case for file names and selectors (e.g., `user-profile.component.ts`, `selector: 'app-user-profile'`).
- Keep feature-specific components in the owning feature folder.
- Prefer composition over heavy directive APIs.

## Conventions
- Use Angular Signals for local component state and RxJS `Observable`/`BehaviorSubject` for streams originating outside the component.
- Use `OnPush` change detection strategy for performance.
- Use `ngFor`, `ngIf`, `async` pipe in templates; avoid imperative DOM manipulation.
- Use `@Input()` for parent-to-child and `@Output()` with `EventEmitter` for child-to-parent communication.
- Use Angular forms (`ReactiveFormsModule`) over template-driven forms for complex inputs.

## Styling
- Use component-scoped Sass styles via `styleUrls` or `inlineStyleLanguage: 'sass'`.
- Use utility classes sparingly; prefer component styles and global variables defined in `src/styles.sass`.
- Preserve accessible focus, hover, disabled, loading, and error states.

## Boundaries
- Components may call Angular services via DI (constructor injection or `inject()`).
- Components must not embed raw network calls or persistence logic.
- Components should remain presentation-focused; delegate data logic to services.
