# Troubleshooting

**Blank page or missing styles:** serve the directory containing `index.html`; preserve relative `css/`, `js/`, and `assets/` paths; inspect the browser console and network panel.

**Splash does not complete:** inspect JavaScript errors and confirm `js/splash-screen.js` loads. Lottie is an enhancement; check the CSS fallback if its external library is unavailable.

**Branding does not update:** check `js/branding-config.js`, configured asset paths, and browser cache.

**Login does not authenticate:** expected behavior. The login is a frontend demonstration with no backend.

**Charts do not show live values:** the catalog contains illustrative SVG previews. Integrate a chart library and supply validated data.

**Mobile layout differs:** test the exact viewport and browser, inspect custom CSS overrides, and do not rely on hover-only interactions.
