# Installation

NEXORA currently has no build pipeline or package manager configuration.

```bash
php -S localhost:8000
# or
python -m http.server 8000
```

Open `http://localhost:8000`. Keep `css/`, `js/`, and `assets/` at their expected relative paths when deploying to static hosting. Configure HTTPS and appropriate security headers. Do not deploy the demo login as an authentication service.
