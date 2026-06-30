# Target Contexts

Target contexts describe one concrete feature, page, bug, workflow, or module. They are intentionally small and should be created only when repeated work on a focused area would benefit from stable rules.

## Naming

Use a clear feature name:

```text
.context/targets/UserProfileCardContext.md
.context/targets/BillingWebhookContext.md
.context/targets/SearchResultsPageContext.md
```

## Template

```markdown
---
name: FeatureNameContext
extends: ComponentContext
description: Task-critical rules for FeatureName.
---

# Target: Feature Name

## State & Data Contracts
- List concrete props, parameters, route values, API payloads, or domain rules.

## Technical Boundaries
- List files, imports, side effects, or ownership limits the assistant must respect.

## Verification
- List the narrow commands or checks that prove work in this target is correct.
```

Keep target contexts short. If a rule applies across many targets, move it to a parent context or skill.
