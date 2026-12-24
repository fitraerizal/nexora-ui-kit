# Smoke Checks and QA Status

Only mark a check complete after it has actually been run.

## Source-level checks
- [ ] Splash lifecycle reaches the intended dashboard state.
- [ ] Every navigation target has a matching page section.
- [ ] Loader, button, icon, modal/drawer, typography/color, and UI-state pages exist.
- [ ] Charts & Graphs contains 37 chart preview cards.
- [ ] Local CSS, JavaScript, and asset references resolve.
- [ ] JavaScript syntax checks pass.
- [ ] HTML IDs are unique.
- [ ] ZIP integrity passes.

## Manual browser checks
- [ ] Open `index.html` through a local HTTP server.
- [ ] Open `login.html`.
- [ ] Verify sidebar and top-navigation layouts.
- [ ] Verify dropdown, account menu, modal, and drawer interactions.
- [ ] Verify theme switching and chart search.
- [ ] Verify 360px, 768px, 1280px, and 1440px viewports.
- [ ] Verify keyboard-only navigation and visible focus.
- [ ] Verify reduced-motion behavior.
- [ ] Check browser console and network panel.

## Accessibility and compatibility
- [ ] Run axe-core or Lighthouse.
- [ ] Test with a screen reader.
- [ ] Verify contrast in both themes.
- [ ] Test supported Chrome, Firefox, and Edge versions.

This is a static frontend showcase. Authentication, persistence, API integration, server-side authorization, and live chart data are not included. Dashboard and analytics values are illustrative. Do not claim browser automation, device testing, screen-reader testing, automated accessibility scans, or formal WCAG audits unless completed.
