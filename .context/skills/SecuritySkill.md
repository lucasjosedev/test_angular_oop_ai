---
name: SecuritySkill
type: Mixin
usage: Inject only when handling authentication, authorization, validation, secrets, user input, or external data.
---

# Skill: Security

## Input & Trust Boundaries
- Treat user input, external API responses, URL parameters, storage, and environment variables as untrusted.
- Validate and normalize untrusted data before using it in application logic.
- Prefer allowlists over denylists for accepted values.

## Secrets
- Never commit secrets, credentials, tokens, private keys, or generated sensitive files.
- Read secrets from environment variables or the project-approved secret manager.
- Do not log sensitive values.

## Authorization
- Check authorization at the server or service boundary, not only in UI state.
- Keep permission checks explicit and testable.
- Fail closed when authorization state is missing or ambiguous.

## Web Safety
- Avoid unsafe HTML injection.
- Sanitize content before rendering if rich text is unavoidable.
- Keep error messages useful without exposing internal details.
