# AGENTS.md — test_angular_oop_ai

## Context system (OOCX)

- **Always read `.context/RUNTIME.md` first** — it defines the context resolution chain.
- Context chain order: `BaseContext.md` → `parents/ComponentContext.md` or `ServiceContext.md` → `targets/[Feature]Context.md` → `skills/[Skill].md`.
- Prefer the narrowest chain that completes the task. Do not load unrelated feature context.

## Stack

- Angular 17, standalone components (no NgModules), SSR via Express (`server.ts`).
- TypeScript strict mode. Testing: Jasmine + Karma (configured in `angular.json`, no `karma.conf.js`).
- **Sass `.sass` indented syntax** (not `.scss`) — set via `inlineStyleLanguage: 'sass'` in angular.json.
- Reactive state: RxJS 7 + Angular Signals.

## Commands

| Command | Purpose |
|---|---|
| `ng serve` | Dev server at `localhost:4200` |
| `ng test` | Run tests in watch mode (Karma) |
| `npm test` | Run tests once |
| `ng build` | Production build to `dist/test_angular_oop_ai` |
| `ng generate component path/to/name` | New standalone component |
| `ng generate service path/to/name` | New service |
| `serve:ssr:test_angular_oop_ai` | `node dist/test_angular_oop_ai/server/server.mjs` for SSR preview |

## Conventions

- **Single quotes** for TypeScript (`.editorconfig` rule `[*.ts] quote_type = single`).
- No ESLint or Prettier configured. `.editorconfig` is the only formatting guide (2-space indent, UTF-8, trailing whitespace trimmed).
- Named exports preferred over default exports.
- `OnPush` change detection for components.

## Gotchas

- `opencode.json` is **deleted in working tree** (not staged). Git HEAD still has `customInstructions: "Always read .context/RUNTIME.md"`.
- Only 2 commits in history. The project is in early setup phase — no services, no routes, no features beyond the Angular scaffold.
- Installed agent skills: `angular-developer`, `angular-new-app` (see `skills-lock.json`).
- Build artifacts in `dist/`, `.angular/cache/` — both gitignored.
