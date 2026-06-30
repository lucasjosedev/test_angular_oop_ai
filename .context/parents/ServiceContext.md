---
name: ServiceContext
extends: BaseContext
description: Architectural rules for data access, API mapping, and side effects.
---

# Service Context

## Structure
- Generate services with Angular CLI: `ng generate service path/to/name`.
- Use `@Injectable({ providedIn: 'root' })` for singleton services; use component-level providers for scoped services.
- Use Angular `HttpClient` for HTTP calls via DI injection.
- Expose typed `Observable<T>` or `Signal<T>` from services; keep RxJS pipelines inside service boundaries.
- Map API responses to domain models within the service.

## Data Contracts
- Type all request inputs and response outputs with TypeScript interfaces.
- Validate untrusted external data at the service boundary before it enters application state.
- Normalize external API naming into internal domain naming at the service layer.

## Error Handling
- Use RxJS `catchError` to transform HTTP errors into predictable error shapes.
- Use Angular HTTP interceptors for cross-cutting concerns (auth headers, logging, error mapping).
- Throw only for unexpected or unrecoverable failures; return `Observable<never>` or typed error objects for expected failures.
- Never swallow errors silently; surface them to callers with enough context to handle them.

## Boundaries
- Services may depend on `HttpClient`, other services, and domain types.
- Services must not import UI components or Angular template APIs.
- Services may use Angular DI (`inject()` or constructor injection) for dependencies.
- Tests must mock `HttpClient` via `HttpClientTestingController` and mock other service dependencies.
