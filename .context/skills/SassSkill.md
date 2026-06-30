---
name: SassSkill
type: Mixin
usage: Inject only when changing styles, layout, responsive behavior, visual states, or design tokens.
---

# Skill: Sass

## Styling Conventions
- Use `.sass` syntax (indented syntax, no braces/semicolons) throughout the project.
- Use component-scoped styles via Angular `styleUrls` or `inlineStyleLanguage: 'sass'`.
- Define global variables, mixins, and functions in `src/styles.sass`.

## Naming
- Use kebab-case for class names and selectors.
- Prefer BEM-like naming within component styles when coordination across components is needed.
- Avoid deep nesting (max 3 levels) to keep specificity low.

## Responsive Layout
- Design mobile behavior first, then add breakpoint-specific refinements.
- Prevent text overflow with appropriate wrapping, truncation, or min-width constraints.
- Keep fixed-format UI stable with explicit dimensions, grid tracks, or aspect ratios.

## States
- Include visible focus, hover, active, disabled, loading, and error states when the component supports them.
- Do not rely on color alone to communicate state.

## Boundaries
- Do not modify global theme variables in `src/styles.sass` unless the task explicitly requires a design-system change.
- Do not use `!important` unless overriding a third-party library style where no alternative exists.
