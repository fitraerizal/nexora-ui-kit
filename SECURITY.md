# Security Policy

## Scope
NEXORA is a frontend UI showcase. It does not provide a production authentication service, database, API, or authorization system.

## Reporting
Do not disclose exploitable details in a public issue. Use GitHub's private vulnerability reporting feature if enabled. Otherwise, contact the repository maintainer privately using contact information published in the repository profile.

Include a concise impact description, affected files or versions, safe reproduction steps, and suggested mitigation if known.

## Integrator guidance
- Treat demo login and logout as non-secure UI demonstrations.
- Implement authentication, authorization, CSRF protection, validation, rate limiting, secure cookies, and security headers in the host application.
- Never rely on hidden UI controls for access control.
- Do not place secrets, credentials, or session tokens in frontend source or local storage.
- Validate uploaded branding assets on the server.
- Do not use sample analytics values as real records.
