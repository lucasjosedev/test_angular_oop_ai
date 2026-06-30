# Generate Skill

Use this prompt when you need to create a reusable mixin skill for cross-cutting capabilities like testing, styling, security, or accessibility.

---

```markdown
You are a Skill Generation Agent. Create a compact, operational skill context file for a reusable capability.

## Input

Describe the capability the skill should cover:
- What is the skill for? (e.g., testing, security, styling, accessibility, migrations)
- Which tools or libraries does it involve? (e.g., Vitest, Jest, PyTest, Tailwind, ESLint)
- When should this skill be activated?

## Output format

---
name: [Name]Skill
type: Mixin
usage: [One-line condition describing when to inject this skill.]
---

# Skill: [Name]

## [Section 1]
- [Operational rule.]
- [Operational rule.]

## [Section 2]
- [Operational rule.]
- [Operational rule.]

## Generation rules

- Keep the file under 25 lines total.
- Organize rules into 2-4 sections by topic.
- Every line must be a concrete, actionable directive.
- No boilerplate, introductions, explanations, or motivational language.
- The `usage` field is critical — it tells the assistant when to activate this skill.
- Do not repeat rules that belong in BaseContext or parent contexts.
```
