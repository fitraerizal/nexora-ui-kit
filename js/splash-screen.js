/* NEXORA v3.1 splash lifecycle: minimum display + safe transition to login */
(() => {
  const splash = document.getElementById('splashScreen');
  if (!splash) return;
  const status = document.getElementById('splashStatusText');
  const loader = document.getElementById('eduverseLottie');
  const fallback = document.querySelector('.lottie-fallback');
  const phases = [
    'Mapping learning intelligence',
    'Connecting knowledge attributes',
    'Preparing diagnostic environment',
    'Learning workspace ready'
  ];
  let phase = 0;
  const phaseTimer = window.setInterval(() => {
    phase = (phase + 1) % phases.length;
    if (status) status.textContent = phases[phase];
  }, 650);

  // Lottie is progressive enhancement; the CSS animated icon remains as offline fallback.
  const startLottie = () => {
    if (!window.lottie || !loader) return;
    try {
      const animation = window.lottie.loadAnimation({
        container: loader, renderer: 'svg', loop: true, autoplay: true,
        path: 'assets/animations/eduverse-loader.json'
      });
      animation.addEventListener('DOMLoaded', () => {
        loader.classList.add('is-ready');
        if (fallback) fallback.hidden = true;
      });
      animation.addEventListener('data_failed', () => {
        loader.classList.remove('is-ready');
        if (fallback) fallback.hidden = false;
      });
    } catch (_) {
      if (fallback) fallback.hidden = false;
    }
  };
  startLottie();

  // Deterministic local-file-safe lifecycle. Do not depend on window load/CDN.
  splash.classList.add('is-loading');
  let completed = false;
  const transitionToDashboard = () => {
    if (completed) return;
    completed = true;
    window.clearInterval(phaseTimer);
    if (status) status.textContent = 'Opening your dashboard';

    // The app script is loaded before this file. Keep a DOM fallback in case
    // another script has failed and goTo is unavailable.
    try {
      if (typeof window.goTo === 'function') {
        window.goTo('overview');
      } else {
        document.querySelectorAll('.page-view').forEach(page => {
          page.classList.toggle('active', page.id === 'page-overview');
        });
        document.body.classList.remove('login-mode');
      }
    } catch (error) {
      console.error('NEXORA: login transition failed; applying fallback.', error);
      document.querySelectorAll('.page-view').forEach(page => {
        page.classList.toggle('active', page.id === 'page-overview');
      });
      document.body.classList.remove('login-mode');
    }

    splash.classList.add('is-hidden');
    splash.classList.remove('is-loading');
    window.setTimeout(() => splash.remove(), 750);
  };

  // Always transition after the minimum splash duration, even when opened via
  // file://, offline, or when an external CDN never dispatches a load event.
  window.setTimeout(transitionToDashboard, 2400);
  // Hard fail-safe: never leave the user trapped behind the splash overlay.
  window.setTimeout(transitionToDashboard, 5000);
})();
