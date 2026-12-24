(() => {
  const experience = document.getElementById('loginExperience');
  const lock = document.getElementById('lockScreen');
  const login = document.getElementById('glassLogin');
  const watermark = experience?.querySelector('.school-lineart-watermark');
  const trigger = document.getElementById('swipeUnlock');
  const back = document.getElementById('backToLock');
  const form = document.getElementById('loginForm');
  const toast = document.getElementById('loginToast');
  const dateNode = document.getElementById('lockDate');
  const brand = window.NEXORA_BRANDING || {};
  const schoolName = document.getElementById('schoolLoginName');
  const schoolLogo = document.getElementById('schoolLoginLogo');
  if (schoolName && brand.schoolName) schoolName.textContent = brand.schoolName;
  if (schoolLogo && brand.schoolLogo) schoolLogo.src = brand.schoolLogo;

  if (dateNode) {
    dateNode.textContent = new Intl.DateTimeFormat('en-US', {
      weekday: 'long', day: '2-digit', month: 'long'
    }).format(new Date()).toUpperCase().replace(',', ' ·');
  }

  let toastTimer;
  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  let unlocked = false;
  let pointerStartY = null;
  let pointerStartTime = 0;
  let currentProgress = 0;
  let activePointerId = null;
  let dragged = false;

  function watermarkPositions() {
    if (!watermark || !experience) return null;
    // Keep exactly half of the watermark box inside the viewport at either end.
    // Recalculate on every call so orientation and breakpoint changes are safe.
    const width = watermark.getBoundingClientRect().width;
    const viewportWidth = experience.clientWidth;
    return {
      start: -(width / 2),
      target: viewportWidth - (width / 2)
    };
  }

  function moveWatermark(progress, animate = false) {
    const positions = watermarkPositions();
    if (!positions || !watermark) return;
    watermark.style.transition = animate ? 'left .82s cubic-bezier(.22,.78,.18,1), opacity .7s ease' : 'none';
    watermark.style.left = `${positions.start + (positions.target - positions.start) * Math.max(0, Math.min(1, progress))}px`;
    watermark.style.opacity = String(.15 + Math.max(0, Math.min(1, progress)) * .035);
  }

  // Initialize the watermark at the left half-visible endpoint on first paint.
  // The previous implementation only updated its position after a swipe event.
  moveWatermark(0, false);
  requestAnimationFrame(() => moveWatermark(currentProgress, false));
  const watermarkImage = watermark?.querySelector('img');
  watermarkImage?.addEventListener('load', () => moveWatermark(unlocked ? 1 : currentProgress, false), { once: true });
  if (typeof ResizeObserver !== 'undefined' && experience && watermark) {
    const watermarkResizeObserver = new ResizeObserver(() => {
      moveWatermark(unlocked ? 1 : currentProgress, false);
    });
    watermarkResizeObserver.observe(experience);
    watermarkResizeObserver.observe(watermark);
  }

  function renderProgress(progress) {
    currentProgress = Math.max(0, Math.min(1, progress));
    // The padlock opens in sync with the login panel's reveal progress.
    lock?.style.setProperty('--unlock-progress', String(currentProgress));
    moveWatermark(currentProgress, false);
    const height = lock?.getBoundingClientRect().height || window.innerHeight;
    const offset = -height * currentProgress;
    lock.style.transform = `translate3d(0, ${offset}px, 0)`;
    lock.style.opacity = String(1 - currentProgress * 0.12);

    if (currentProgress > 0.015) {
      login.classList.add('is-visible');
      login.setAttribute('aria-hidden', 'false');
      login.style.visibility = 'visible';
      login.style.opacity = String(Math.min(1, currentProgress * 1.18));
      login.style.transform = `translateY(${(1 - currentProgress) * 28}px)`;
    } else if (!unlocked) {
      login.style.opacity = '0';
      login.style.transform = 'translateY(28px)';
      login.classList.remove('is-visible');
      login.setAttribute('aria-hidden', 'true');
    }
  }

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    moveWatermark(1, true);
    lock.style.setProperty('--unlock-progress', '1');
    lock.classList.remove('is-dragging');
    lock.classList.add('is-unlocked');
    lock.style.transform = '';
    lock.style.opacity = '';
    login.classList.add('is-visible');
    login.setAttribute('aria-hidden', 'false');
    login.style.visibility = '';
    login.style.opacity = '';
    login.style.transform = '';
    window.setTimeout(() => login.querySelector('input[name="username"]')?.focus(), 720);
  }

  function resetSwipe() {
    lock.classList.remove('is-dragging');
    lock.style.transition = '';
    lock.style.transform = '';
    lock.style.opacity = '';
    login.style.transition = '';
    login.style.opacity = '';
    login.style.transform = '';
    if (!unlocked) {
      login.classList.remove('is-visible');
      login.setAttribute('aria-hidden', 'true');
      login.style.visibility = '';
    }
    currentProgress = 0;
    moveWatermark(0, true);
    lock?.style.setProperty('--unlock-progress', '0');
  }

  function relock() {
    // Reset gesture state first so a stale pointer cannot immediately unlock again.
    unlocked = false;
    pointerStartY = null;
    activePointerId = null;
    currentProgress = 0;
    dragged = false;
    moveWatermark(0, true);
    lock?.style.setProperty('--unlock-progress', '0');

    // Reveal the lock screen before hiding the login layer.
    lock.classList.remove('is-dragging', 'is-unlocked');
    lock.style.transition = 'transform .68s cubic-bezier(.22,.78,.18,1), opacity .5s ease, visibility .5s';
    lock.style.visibility = 'visible';
    lock.style.pointerEvents = 'auto';
    lock.style.transform = 'translate3d(0,0,0)';
    lock.style.opacity = '1';

    login.style.transition = 'opacity .38s ease, transform .5s cubic-bezier(.22,.78,.18,1), visibility .38s';
    login.classList.remove('is-visible');
    login.setAttribute('aria-hidden', 'true');
    login.style.opacity = '0';
    login.style.transform = 'translateY(28px)';
    login.style.visibility = 'hidden';
    login.style.pointerEvents = 'none';

    // Clear inline overrides after the transition; stylesheet owns the resting state.
    window.setTimeout(() => {
      if (!unlocked) {
        lock.style.transition = '';
        lock.style.transform = '';
        lock.style.opacity = '';
        lock.style.visibility = '';
        lock.style.pointerEvents = '';
        login.style.transition = '';
        login.style.opacity = '';
        login.style.transform = '';
        login.style.visibility = '';
        login.style.pointerEvents = '';
      }
    }, 720);

    trigger?.focus({ preventScroll: true });
  }

  // The whole lock-screen surface behaves like a phone lock screen.
  lock?.addEventListener('pointerdown', event => {
    if (unlocked || event.button !== 0) return;
    if (event.target.closest('a, input, button:not(#swipeUnlock), select, textarea')) return;
    pointerStartY = event.clientY;
    pointerStartTime = performance.now();
    activePointerId = event.pointerId;
    dragged = false;
    lock.setPointerCapture?.(event.pointerId);
  });

  lock?.addEventListener('pointermove', event => {
    if (pointerStartY === null || event.pointerId !== activePointerId || unlocked) return;
    const delta = pointerStartY - event.clientY;
    if (delta > 4) {
      dragged = true;
      lock.classList.add('is-dragging');
      login.style.transition = 'none';
      renderProgress(delta / (lock.getBoundingClientRect().height * 0.88));
      event.preventDefault();
    } else if (delta < 0 && currentProgress > 0) {
      renderProgress(0);
    }
  });

  lock?.addEventListener('pointerup', event => {
    if (pointerStartY === null || event.pointerId !== activePointerId) return;
    const delta = pointerStartY - event.clientY;
    const elapsed = Math.max(1, performance.now() - pointerStartTime);
    const velocity = delta / elapsed;
    const shouldUnlock = delta > lock.getBoundingClientRect().height * 0.18 || (delta > 34 && velocity > 0.42);
    pointerStartY = null;
    activePointerId = null;
    if (shouldUnlock) {
      unlock();
    } else {
      lock.classList.remove('is-dragging');
      lock.style.transition = 'transform .42s cubic-bezier(.2,.8,.2,1), opacity .35s ease';
      login.style.transition = 'opacity .35s ease, transform .42s ease';
      renderProgress(0);
      window.setTimeout(resetSwipe, 440);
    }
    if (dragged) {
      window.setTimeout(() => { dragged = false; }, 80);
    }
  });
  lock?.addEventListener('pointercancel', () => {
    pointerStartY = null;
    activePointerId = null;
    lock.classList.remove('is-dragging');
    lock.style.transition = 'transform .42s cubic-bezier(.2,.8,.2,1), opacity .35s ease';
    login.style.transition = 'opacity .35s ease, transform .42s ease';
    renderProgress(0);
    window.setTimeout(resetSwipe, 440);
  });

  trigger?.addEventListener('click', () => {
    if (!dragged) unlock();
  });
  trigger?.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      unlock();
    }
  });
  window.addEventListener('resize', () => {
    if (unlocked) moveWatermark(1, false);
    else moveWatermark(currentProgress, false);
  });

  back?.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    relock();
  });

  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const username = form.elements.username.value.trim();
    const password = form.elements.password.value;
    if (!username || !password) return;
    notify(`Demo sign-in berhasil. Selamat datang, ${username}.`);
  });
  document.getElementById('forgotPassword')?.addEventListener('click', () => {
    notify('Fitur pemulihan password belum terhubung ke backend.');
  });
})();