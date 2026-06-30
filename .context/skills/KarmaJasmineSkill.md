---
name: KarmaJasmineSkill
type: Mixin
usage: Inject only when writing, modifying, or debugging unit tests.
---

# Skill: Karma + Jasmine

## Execution Environment
- Test runner: Karma.
- Framework: Jasmine with Angular TestBed.
- Commands: `ng test` (watch mode), `npm test` (single run).

## Test Structure
- Mirror the source path; test files use `.spec.ts` suffix.
- Use Jasmine `describe` / `it` / `expect` blocks.
- Write tests with clear Arrange, Act, and Assert sections.
- Test behavior and public contracts instead of implementation details.

## Angular TestBed Patterns
- Use `TestBed.configureTestingModule` to set up component or service test modules.
- Prefer `TestBed.createComponent` for component tests; use `fixture.detectChanges()` to trigger change detection.
- Use `fixture.componentInstance` to access the component's TypeScript API.
- Use `fixture.debugElement.query(By.css(...))` for DOM queries.
- Use `async` or `fakeAsync` / `tick` for asynchronous operations.

## Mocking
- Use `HttpClientTestingController` to mock HTTP requests instead of real network calls.
- Provide mock services via `TestBed.overrideProvider` or `providers` array.
- Use Jasmine spies (`spyOn`, `jasmine.createSpyObj`) to isolate dependencies.
- Reset or restore mocks between tests when state can leak.

## Commands
- `ng test` — run tests in watch mode.
- `npm test` — run tests once (per project configuration).
