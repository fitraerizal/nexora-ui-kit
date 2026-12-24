# Laravel Blade Integration

This is an integration guide, not a complete Laravel application.

Suggested locations:

```text
resources/views/layouts/app.blade.php
resources/views/components/ui/
resources/views/partials/sidebar.blade.php
resources/views/partials/topbar.blade.php
resources/views/pages/
public/nexora/css/
public/nexora/js/
public/nexora/assets/
```

Move assets into `public/nexora/` or Vite-managed resources. Use a shared Blade layout rather than copying the entire demo markup into each page.

```blade
<link rel="stylesheet" href="{{ asset('nexora/css/tokens.css') }}">
<link rel="stylesheet" href="{{ asset('nexora/css/components.css') }}">
```

Use real authentication, `@csrf`, server-side validation, `auth` middleware, Policies/Gates, secure sessions, and rate limiting. Do not rely on hidden UI controls for authorization. Replace all sample values with authorized backend data. Use server-side pagination and validated filters for large tables.

Production checklist: authentication; authorization; CSRF; validation; rate limiting; security headers; server-backed data; upload validation; accessibility testing; logging and monitoring.
