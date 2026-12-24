# NEXORA UI Kit

**A modern frontend interface foundation and design-system showcase for education platforms.**

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)
[![Status: UI Showcase](https://img.shields.io/badge/status-UI%20showcase-blue.svg)](#project-status)

**[View Live Demo](https://fitraerizal.github.io/nexora-ui-kit/)** · [Source Code](https://github.com/fitraerizal/nexora-ui-kit)

**Designed & Developed by Erizal**

NEXORA is a reusable frontend UI foundation for education products, learning-management interfaces, school administration systems, and learning analytics experiences. It combines a contemporary visual language, reusable CSS patterns, interactive vanilla JavaScript demonstrations, and small framework integration starters.

> NEXORA is a frontend UI kit and showcase. It is **not** a complete LMS, charting engine, authentication system, or production-ready backend.

## Highlights

- Semantic HTML, CSS design tokens, and vanilla JavaScript.
- Light and dark themes.
- Sidebar and hybrid top-navigation layouts with responsive mobile navigation.
- Reusable patterns for buttons, forms, cards, tables, modals, drawers, dropdowns, badges, loading, empty, and error states.
- Dashboard and analytics showcase with illustrative data.
- Searchable catalog of **37 chart-pattern previews**.
- Splash-screen, loader, and standalone login showcase experiences.
- Starter examples for Vanilla JavaScript, Laravel Blade, and React.

## Quick start

Requirements: a modern browser and a local static HTTP server. No Node.js build step is required for the current showcase.

```bash
git clone https://github.com/fitraerizal/nexora-ui-kit.git
cd nexora-ui-kit
php -S localhost:8000
```

Alternatively, run `python -m http.server 8000`. Open `http://localhost:8000`. The standalone login preview is available at `/login.html`.

Serving over HTTP is recommended instead of opening the HTML file directly.

## Project structure

```text
nexora-ui-kit/
├── index.html
├── login.html
├── css/
│   ├── tokens.css
│   ├── components.css
│   ├── splash-screen.css
│   └── login-page.css
├── js/
│   ├── app.js
│   ├── branding-config.js
│   ├── splash-screen.js
│   └── login-page.js
├── assets/
├── adapters/
│   ├── vanilla/
│   ├── blade/
│   └── react/
├── docs/
└── tests/
```

## Design system

NEXORA uses cool academic neutrals, scholarly teal, and restrained cyan, coral, and lavender accents. Main light-theme tokens include `--bg: #E8F0F3`, `--surface: #F7FAFB`, `--text: #20343D`, and `--primary: #347C83`. Dark mode overrides the same CSS custom properties. See [Design System](docs/design-system.md) and [Theming](docs/theming.md).

## Showcase areas

The main `index.html` showcase includes Overview, UI Components, Data Management, templates, Analytics, Settings, Loader Gallery, Charts & Graphs, Button System, Icon Library, Modal & Overlay, Typography & Colors, UI States, and Login Showcase. `login.html` is a separate lock-screen and glass sign-in preview.

## Chart catalog

Charts & Graphs contains 37 illustrative SVG chart-pattern previews. They are not live data-bound charts or a charting engine. Dashboard and analytics values are also sample data. For production visualizations, integrate a chart library such as Apache ECharts, Chart.js, or Plotly and provide validated application data. The 3D-like CSS styling is decorative and does not represent a third analytical dimension. See [Charts and Analytics](docs/charts-and-analytics.md).

## Framework adapters

- [Vanilla JavaScript](adapters/vanilla/README.md)
- [Laravel Blade](adapters/blade/README.md)
- [React](adapters/react/README.md)
- [Laravel 12 integration guide](docs/laravel-blade.md)

These are starter examples, not complete framework packages.

## Branding

Edit `js/branding-config.js` and replace the placeholder SVG assets in `assets/branding/` with artwork you are authorized to use. Branding configuration is static; it is not a persisted settings module or upload feature.

## Project status and security

The demo login accepts non-empty values locally; it does not authenticate users or create a secure session. Demo logout does not revoke a server session. This package has no database, API, role/permission system, server-side validation, or persistence layer.

Before production use, implement authentication, server-side authorization, CSRF protection, validation, secure sessions, rate limiting, and appropriate security headers. Replace sample data with validated, authorized records. See [SECURITY.md](SECURITY.md).

## Browser support

The project targets modern evergreen browsers. Some enhancements, including `backdrop-filter` and CSS `color-mix()`, depend on browser support. A formal browser compatibility matrix has not been certified; test in the environments supported by your application.

## Documentation

- [Documentation index](docs/README.md)
- [Getting Started](docs/getting-started.md)
- [Installation](docs/installation.md)
- [Project Structure](docs/project-structure.md)
- [Design System](docs/design-system.md)
- [Components](docs/components.md)
- [Navigation](docs/navigation.md)
- [Charts and Analytics](docs/charts-and-analytics.md)
- [Accessibility](docs/accessibility.md)
- [Responsive Design](docs/responsive-design.md)
- [Customization](docs/customization.md)
- [Laravel Blade Integration](docs/laravel-blade.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Smoke-check list](tests/smoke-checks.md)

## Contributing

Bug reports, improvements, and documentation contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

Released under the [MIT License](LICENSE). Third-party assets, fonts, and services may be subject to their own terms.

## Credits

**Designed & Developed by Erizal.** See [CREDITS.md](CREDITS.md).
