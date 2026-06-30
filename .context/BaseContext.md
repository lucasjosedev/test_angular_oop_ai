---
name: BaseContext
type: Core
description: Global project invariants. Every AI interaction starts here.
---

# Global Project Constitution

## Technical Stack
- Environment: Node.js current LTS.
- Framework: Angular 17 with Angular CLI.
- Rendering: Angular SSR via Express (`server.ts`).
- Language: TypeScript strict mode.
- Reactive state: RxJS 7 with Angular Signals where appropriate.
- Styling: Sass (`.sass` syntax) with component-scoped styles.
- Testing: Jasmine with Karma test runner via Angular TestBed.

## Universal Code Guardrails
- Write only what the task requires.
- Do not add speculative abstractions, placeholders, TODOs, or unrelated boilerplate.
- Keep TypeScript strict. Avoid `any`; prefer interfaces, generics, discriminated unions, or typed adapters.
- Prefer named exports over default exports unless the local codebase already requires otherwise.
- Keep changes scoped to the active task and the active context chain.

## Runtime Validation
- Validate external input at system boundaries.
- Do not duplicate runtime validation for internal values already protected by TypeScript unless the value crosses a trust boundary.

## Token Saving Directive
- If a rule is not documented in the active context chain, use idiomatic conventions for the detected stack.
- Do not infer hidden architecture rules from unrelated files.
- Read only the files needed to complete or verify the active task.
