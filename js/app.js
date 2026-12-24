const root=document.documentElement;
const branding=window.NEXORA_BRANDING||{};
const schoolLoginName=document.getElementById('schoolLoginName');
const schoolLoginLogo=document.querySelector('.school-login-logo');
if(schoolLoginName&&branding.schoolName)schoolLoginName.textContent=branding.schoolName;
if(schoolLoginLogo&&branding.schoolLogo)schoolLoginLogo.src=branding.schoolLogo;
const toast=document.getElementById('toast');
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2300)}
function setTheme(theme){root.dataset.theme=theme;const dark=theme==='dark';document.getElementById('themeIcon').textContent=dark?'☀':'☾';document.getElementById('themeText').textContent=dark?'Light mode':'Dark mode';document.querySelectorAll('[data-theme-choice]').forEach(b=>b.classList.toggle('selected',b.dataset.themeChoice===theme))}
document.getElementById('themeToggle').addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
document.querySelectorAll('[data-theme-choice]').forEach(b=>b.addEventListener('click',()=>setTheme(b.dataset.themeChoice)));

function goTo(page){
  const target=document.getElementById(`page-${page}`);
  if(!target){console.warn(`NEXORA: page '${page}' not found.`);return;}
  document.body.classList.remove('login-mode');
  document.querySelectorAll('.page-view').forEach(v=>v.classList.toggle('active',v===target));
  document.querySelectorAll('.nav-item[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  const active=document.querySelector(`.nav-item[data-page="${page}"]`);
  document.getElementById('breadcrumbCurrent').textContent=active?active.textContent.trim():page;
  document.getElementById('sidebar').classList.remove('open');
  const progress=document.getElementById('navigationProgress');
  if(progress){progress.classList.remove('is-active');void progress.offsetWidth;progress.classList.add('is-active');window.setTimeout(()=>progress.classList.remove('is-active'),680);}
  window.scrollTo({top:0,behavior:root.dataset.reduceMotion==='true'?'auto':'smooth'});
}
window.goTo=goTo;
document.querySelectorAll('.nav-item[data-page]').forEach(b=>b.addEventListener('click',()=>goTo(b.dataset.page)));
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>goTo(b.dataset.goto)));
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
const mobileSidebar = document.getElementById('sidebar');
document.addEventListener('click', event => {
  if (window.matchMedia('(max-width: 760px)').matches &&
      mobileSidebar?.classList.contains('open') &&
      !mobileSidebar.contains(event.target) &&
      !event.target.closest('#menuToggle')) {
    mobileSidebar.classList.remove('open');
  }
});
mobileSidebar?.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 760px)').matches) mobileSidebar.classList.remove('open');
  });
});


// Desktop sidebar collapse: icon-only rail with tooltips and accessible state.
const appShell = document.querySelector('.app-shell');
const sidebarCollapseToggle = document.getElementById('sidebarCollapseToggle');
const sidebar = document.getElementById('sidebar');
const sidebarStorageKey = 'eduverse-sidebar-collapsed';

function setSidebarCollapsed(collapsed) {
  if (!appShell || !sidebarCollapseToggle) return;
  appShell.classList.toggle('sidebar-collapsed', collapsed);
  sidebarCollapseToggle.setAttribute('aria-pressed', String(collapsed));
  sidebarCollapseToggle.setAttribute('aria-label', collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar');
  sidebarCollapseToggle.setAttribute('title', collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar');
  sidebarCollapseToggle.textContent = collapsed ? '☷' : '☰';
}
try {
  setSidebarCollapsed(localStorage.getItem(sidebarStorageKey) === 'true');
} catch (error) {
  setSidebarCollapsed(false);
}
sidebarCollapseToggle?.addEventListener('click', () => {
  const collapsed = !appShell.classList.contains('sidebar-collapsed');
  setSidebarCollapsed(collapsed);
  try { localStorage.setItem(sidebarStorageKey, String(collapsed)); } catch (error) {}
});

// Give icon-only navigation items accessible names and native hover labels.
sidebar?.querySelectorAll('.nav-item').forEach(item => {
  const label = item.textContent.trim().replace(/\\s+/g, ' ');
  if (label) {
    item.setAttribute('aria-label', label);
    item.setAttribute('title', label);
  }
});


// Use a viewport-level tooltip instead of ::after. The sidebar and its nav list
// are overflow-clipped scroll containers, so pseudo-element tooltips get cut off.
(() => {
  if (!sidebar || !appShell) return;
  const tooltip = document.createElement('div');
  tooltip.className = 'sidebar-fixed-tooltip';
  tooltip.setAttribute('role', 'tooltip');
  tooltip.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tooltip);

  let activeItem = null;
  const isCollapsedDesktop = () =>
    window.matchMedia('(min-width: 761px)').matches &&
    appShell.dataset.sidebarLayout !== 'top' &&
    appShell.classList.contains('sidebar-collapsed');

  function hideTooltip() {
    activeItem = null;
    tooltip.classList.remove('is-visible');
    tooltip.setAttribute('aria-hidden', 'true');
  }

  function positionTooltip() {
    if (!activeItem || !isCollapsedDesktop()) { hideTooltip(); return; }
    const rect = activeItem.getBoundingClientRect();
    const width = tooltip.getBoundingClientRect().width;
    const height = tooltip.getBoundingClientRect().height;
    const left = Math.min(rect.right + 12, window.innerWidth - width - 8);
    const top = Math.max(8, Math.min(rect.top + rect.height / 2 - height / 2, window.innerHeight - height - 8));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }

  function showTooltip(item) {
    if (!isCollapsedDesktop()) return;
    const label = item.getAttribute('aria-label') || item.getAttribute('title') || item.textContent.trim();
    if (!label) return;
    activeItem = item;
    tooltip.textContent = label;
    tooltip.classList.add('is-visible');
    tooltip.setAttribute('aria-hidden', 'false');
    positionTooltip();
  }

  sidebar.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('pointerenter', () => showTooltip(item));
    item.addEventListener('pointerleave', hideTooltip);
    item.addEventListener('focus', () => showTooltip(item));
    item.addEventListener('blur', hideTooltip);
  });
  window.addEventListener('resize', positionTooltip, { passive: true });
  sidebar.addEventListener('scroll', positionTooltip, { passive: true });
  window.addEventListener('scroll', positionTooltip, { passive: true, capture: true });
  sidebarCollapseToggle?.addEventListener('click', () => {
    if (!isCollapsedDesktop()) hideTooltip();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hideTooltip();
  });
})();
document.querySelectorAll('[data-toast]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showToast(el.dataset.toast)}));
document.getElementById('notifyButton').addEventListener('click',()=>showToast('You are all caught up.'));

// Account menu: the entire profile row (avatar/name/ellipsis) is the trigger.
const accountMenuWrap = document.getElementById('accountMenuWrap');
const accountMenuTrigger = document.getElementById('accountMenuTrigger');
const accountMenu = document.getElementById('accountMenu');

function positionAccountMenu() {
  if (!accountMenu?.classList.contains('open') || !accountMenuTrigger) return;
  const anchor = accountMenuTrigger.getBoundingClientRect();
  const menu = accountMenu.getBoundingClientRect();
  const margin = 12;
  const width = Math.min(Math.max(menu.width, 230), window.innerWidth - margin * 2);
  let left = anchor.right - width;
  left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));
  let top = anchor.bottom + 8;
  if (top + menu.height > window.innerHeight - margin) {
    top = anchor.top - menu.height - 8;
  }
  top = Math.max(margin, Math.min(top, window.innerHeight - menu.height - margin));
  Object.assign(accountMenu.style, {
    position: 'fixed',
    left: `${left}px`,
    right: 'auto',
    top: `${top}px`,
    bottom: 'auto',
    width: `${width}px`,
    maxWidth: `calc(100vw - ${margin * 2}px)`,
    zIndex: '2500'
  });
}

function closeAccountMenu() {
  if (!accountMenu || !accountMenuTrigger) return;
  accountMenu.classList.remove('open');
  accountMenuTrigger.setAttribute('aria-expanded', 'false');
  accountMenu.style.removeProperty('position');
  accountMenu.style.removeProperty('left');
  accountMenu.style.removeProperty('right');
  accountMenu.style.removeProperty('top');
  accountMenu.style.removeProperty('bottom');
  accountMenu.style.removeProperty('width');
  accountMenu.style.removeProperty('max-width');
  accountMenu.style.removeProperty('z-index');
}

function toggleAccountMenu(forceOpen) {
  if (!accountMenu || !accountMenuTrigger) return;
  const shouldOpen = typeof forceOpen === 'boolean'
    ? forceOpen
    : !accountMenu.classList.contains('open');
  accountMenu.classList.toggle('open', shouldOpen);
  accountMenuTrigger.setAttribute('aria-expanded', String(shouldOpen));
  if (shouldOpen) requestAnimationFrame(positionAccountMenu);
  else closeAccountMenu();
}

window.addEventListener('resize', positionAccountMenu);
window.addEventListener('scroll', positionAccountMenu, true);

accountMenuTrigger?.addEventListener('click', event => {
  event.preventDefault();
  event.stopPropagation();
  toggleAccountMenu();
});

accountMenu?.addEventListener('click', event => event.stopPropagation());
document.addEventListener('click', event => {
  if (!accountMenuWrap?.contains(event.target)) closeAccountMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const wasOpen = accountMenu?.classList.contains('open');
    closeAccountMenu();
    if (wasOpen) accountMenuTrigger?.focus();
  }
});

accountMenu?.querySelectorAll('[data-account-action]').forEach(item => {
  item.addEventListener('click', () => {
    const action = item.dataset.accountAction;
    closeAccountMenu();
    if (action === 'profile') {
      goTo('settings');
      showToast('Membuka profil pengguna.');
    } else if (action === 'preferences' || action === 'security') {
      goTo('settings');
      showToast(action === 'security'
        ? 'Pengaturan keamanan demo belum terhubung ke backend.'
        : 'Preferensi akun tersedia pada halaman Settings.');
    } else if (action === 'help') {
      showToast('Pusat bantuan NEXORA belum terhubung pada prototipe ini.');
    } else if (action === 'logout') {
      // Prototype logout: return to login/lock screen. No server session exists yet.
      window.location.assign('login.html');
    }
  });
});

const modalBackdrop=document.getElementById('modalBackdrop');
const modalDialog=document.getElementById('activeGlassModal');
const drawerBackdrop=document.getElementById('drawerBackdrop');
let modalReturnFocus=null;
const modalPresets={
 confirm:{size:'',eyebrow:'CONFIRMATION',title:'Create a new course?',description:'Your new course workspace will be created with the selected settings. You can update its details later.',body:'<div class="glass-modal-meta"><span class="glass-modal-dot"></span> Changes can be reviewed before publishing</div>',action:'Continue'},
 small:{size:'modal-sm',eyebrow:'INFORMATION',title:'A quick update',description:'Your workspace preferences are saved locally in this prototype.',body:'<div class="glass-modal-meta"><span class="glass-modal-dot"></span> Informational dialog · no action required</div>',action:'Got it'},
 large:{size:'modal-lg',eyebrow:'LEARNING SUMMARY',title:'Class performance overview',description:'A larger dialog can display more detailed information without navigating away from the current page.',body:'<div class="modal-summary-grid"><div><small>AVERAGE SCORE</small><strong>82.4</strong></div><div><small>COMPLETION</small><strong>91%</strong></div><div><small>STUDENTS</small><strong>32</strong></div></div><p class="modal-long-copy">Use large dialogs for contextual reports, multi-section information, or content that benefits from a wider reading area. Keep the information hierarchy clear and avoid turning a modal into a full application page.</p>',action:'Close'},
 form:{size:'modal-lg',eyebrow:'QUICK CREATE',title:'Add a learning activity',description:'A compact form can be completed without leaving the current workflow.',body:'<form id="modalQuickForm" class="modal-form"><label class="field">Activity name<input class="control" name="activity" required placeholder="e.g. Computational thinking"></label><label class="field">Category<select class="control" name="category"><option>Assessment</option><option>Learning material</option><option>Project</option></select></label><label class="field">Description<textarea class="control" name="description" rows="3" placeholder="Add a short description"></textarea></label></form>',action:'Save activity'},
 scroll:{size:'modal-lg modal-scrollable',eyebrow:'SCROLLABLE CONTENT',title:'Guidelines for diagnostic reports',description:'The modal body scrolls independently while the action area stays visible.',body:'<div class="modal-scroll-copy">'+Array.from({length:6},(_,i)=>`<h3>Section ${i+1}</h3><p>Present supporting information in concise sections. Keep labels descriptive, use adequate spacing, and make sure long content remains readable on smaller screens. A scrollable modal is appropriate when the content is secondary to the current task but still needs more room than a compact dialog.</p>`).join('')+'</div>',action:'Understood'}
};
function openModal(trigger=null,preset='confirm'){
  modalReturnFocus=trigger||document.activeElement;
  const config=modalPresets[preset]||modalPresets.confirm;
  modalDialog.className=`modal glass-modal ${config.size}`.trim();
  document.getElementById('modalEyebrow').textContent=config.eyebrow;
  document.getElementById('modalTitle').textContent=config.title;
  document.getElementById('modalDescription').textContent=config.description;
  document.getElementById('modalDynamicBody').innerHTML=config.body;
  document.getElementById('confirmModal').textContent=config.action;
  modalBackdrop.dataset.preset=preset;
  modalBackdrop.classList.add('open');modalBackdrop.setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
  modalDialog.querySelector('.modal-close').focus();
  const quickForm=document.getElementById('modalQuickForm');
  quickForm?.addEventListener('submit',e=>e.preventDefault());
}
function closeModal(){
  if(!modalBackdrop.classList.contains('open'))return;
  modalBackdrop.classList.remove('open');modalBackdrop.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');
  modalReturnFocus?.focus?.();
}
function openDrawer(){drawerBackdrop.classList.add('open')}
function closeDrawer(){drawerBackdrop.classList.remove('open')}
document.getElementById('openModal')?.addEventListener('click',e=>openModal(e.currentTarget,'confirm'));
document.querySelectorAll('[data-open-demo-modal]').forEach(b=>b.addEventListener('click',e=>openModal(e.currentTarget,'confirm')));
document.querySelectorAll('[data-modal-preset]').forEach(b=>b.addEventListener('click',e=>openModal(e.currentTarget,e.currentTarget.dataset.modalPreset)));


document.querySelectorAll('[data-close-modal]').forEach(b=>b.addEventListener('click',closeModal));
document.getElementById('confirmModal').addEventListener('click',()=>{const preset=modalBackdrop.dataset.preset;if(preset==='form'){const form=document.getElementById('modalQuickForm');if(!form?.reportValidity())return;showToast('Activity validated. Backend persistence is not connected.')}else showToast(preset==='confirm'?'Confirmation received (demo).':'Dialog action completed (demo).');closeModal();});
modalBackdrop.addEventListener('click',e=>{if(e.target===modalBackdrop)closeModal()});
document.getElementById('openDrawer').addEventListener('click',openDrawer);
document.getElementById('openDrawerFromPage')?.addEventListener('click',openDrawer);
document.querySelectorAll('[data-close-drawer]').forEach(b=>b.addEventListener('click',closeDrawer));
drawerBackdrop.addEventListener('click',e=>{if(e.target===drawerBackdrop)closeDrawer()});
document.getElementById('labToggle').addEventListener('click',()=>document.getElementById('labMenu').classList.toggle('open'));
document.getElementById('dropdownTrigger').addEventListener('click',e=>{e.stopPropagation();document.getElementById('dropdownMenu').classList.toggle('open')});
document.addEventListener('click',e=>{if(!e.target.closest('.dropdown-wrap'))document.getElementById('dropdownMenu').classList.remove('open')});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeModal();closeDrawer();document.getElementById('dropdownMenu').classList.remove('open');document.getElementById('labMenu').classList.remove('open')}
  if(e.key==='Tab'&&modalBackdrop.classList.contains('open')){
    const focusables=[...modalDialog.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')];
    if(!focusables.length)return;
    const first=focusables[0],last=focusables[focusables.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});

const search=document.getElementById('studentSearch'),filter=document.getElementById('statusFilter');
function filterRows(){const q=(search.value||'').toLowerCase(),status=filter.value;let visible=0;document.querySelectorAll('#studentTable tbody tr').forEach(row=>{const show=row.textContent.toLowerCase().includes(q)&&(status==='all'||row.dataset.status===status);row.hidden=!show;if(show)visible++});document.getElementById('rowCount').textContent=`Showing ${visible} sample record${visible===1?'':'s'}`}
search.addEventListener('input',filterRows);filter.addEventListener('change',filterRows);
document.getElementById('selectAll').addEventListener('change',e=>{document.querySelectorAll('#studentTable tbody tr:not([hidden]) input[type=checkbox]').forEach(c=>c.checked=e.target.checked);updateSelected()});
document.querySelectorAll('#studentTable tbody input[type=checkbox]').forEach(c=>c.addEventListener('change',updateSelected));
function updateSelected(){document.getElementById('selectedCount').textContent=`${document.querySelectorAll('#studentTable tbody input:checked').length} selected`}



// Dashboard layout selector: switch presets without changing dashboard data.
(() => {
  const canvas = document.getElementById('dashboardCanvas');
  const controls = [...document.querySelectorAll('[data-layout-preset]')];
  if (!canvas || !controls.length) return;
  const storageKey = 'eduverse-dashboard-layout';
  const validLayouts = new Set(['classic', 'executive', 'full', 'modular']);
  function applyLayout(layout, persist = false) {
    if (!validLayouts.has(layout)) layout = 'executive';
    canvas.dataset.layout = layout;
    controls.forEach(button => {
      const selected = button.dataset.layoutPreset === layout;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    if (persist) {
      try { localStorage.setItem(storageKey, layout); } catch (error) {}
    }
  }
  let initialLayout = 'executive';
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved && validLayouts.has(saved)) initialLayout = saved;
  } catch (error) {}
  applyLayout(initialLayout);
  controls.forEach(button => button.addEventListener('click', () => {
    applyLayout(button.dataset.layoutPreset, true);
    showToast(`Dashboard layout: ${button.querySelector('b')?.textContent || button.dataset.layoutPreset}`);
  }));
})();

// Form showcase interactions: live character/range feedback and selected-file summaries.
const descriptionInput = document.getElementById('courseDescription');
const descriptionCount = document.getElementById('descriptionCount');
if (descriptionInput && descriptionCount) {
  descriptionInput.addEventListener('input', () => { descriptionCount.textContent = descriptionInput.value.length; });
}
const rangeInput = document.getElementById('volumeRange');
const rangeValue = document.getElementById('rangeValue');
if (rangeInput && rangeValue) {
  rangeInput.addEventListener('input', () => { rangeValue.value = rangeInput.value; rangeValue.textContent = rangeInput.value; });
}
const filePreview = document.getElementById('filePreview');
const fileInputs = ['singleFile', 'multipleFiles', 'imageFile'].map(id => document.getElementById(id)).filter(Boolean);
fileInputs.forEach(input => input.addEventListener('change', () => {
  const selected = fileInputs.flatMap(control => Array.from(control.files || []));
  filePreview.textContent = selected.length
    ? selected.map(file => `${file.name} (${(file.size / 1024).toFixed(1)} KB)`).join(' • ')
    : 'Belum ada file dipilih.';
}));
const formDemoButton = document.getElementById('formDemoButton');
if (formDemoButton) formDemoButton.addEventListener('click', () => showToast('Button control is interactive. No data was submitted.'));

document.getElementById('courseForm').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;showToast('Course form validated. Connect a backend to save.');});
document.getElementById('reduceMotionToggle').addEventListener('change',e=>{root.dataset.reduceMotion=e.target.checked?'true':'false';showToast(e.target.checked?'Reduced motion preference preview enabled.':'Reduced motion preference preview disabled.')});
document.querySelectorAll('.segmented:not(#settingsTheme) button').forEach(b=>b.addEventListener('click',()=>{b.parentElement.querySelectorAll('button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');showToast(`Showing ${b.textContent} sample view.`)}));

const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-count]').forEach(el=>{const target=Number(el.dataset.count);if(reduce){el.textContent=target.toLocaleString('en-US');return}const start=performance.now(),duration=850;function tick(now){const p=Math.min((now-start)/duration,1),v=target*(1-Math.pow(1-p,3));el.textContent=Math.round(v).toLocaleString('en-US');if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)});


/* Login showcase: standalone sign-in page; no lock screen or swipe behavior. */
const loginForm=document.getElementById('loginForm');
loginForm?.addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.currentTarget;
  if(!form.reportValidity())return;
  const username=form.querySelector('input[autocomplete="username"]')?.value.trim();
  const password=form.querySelector('input[autocomplete="current-password"]')?.value;
  if(!username||!password){showToast('Isi username dan password untuk melanjutkan.');return;}
  showToast(`Demo sign-in berhasil. Selamat datang, ${username}.`);
});
// Loader gallery interactions (all demonstrations are local and non-persistent).
document.querySelectorAll('[data-demo-page-loader]').forEach(button=>button.addEventListener('click',()=>{goTo('data');showToast('Navigation loader preview completed.');}));
document.querySelectorAll('[data-demo-splash]').forEach(button=>button.addEventListener('click',()=>{
  const overlay=document.createElement('div');overlay.className='startup-replay-overlay';overlay.innerHTML='<div class="loader-stage"><div class="loader-brand-mark">N</div><div class="loader-orbit"><i></i><i></i><i></i></div><b>Preparing NEXORA workspace</b><small>Loading workspace resources</small><div class="demo-progress"><i></i></div></div>';document.body.appendChild(overlay);window.setTimeout(()=>overlay.remove(),2200);
}));
const analysisButton=document.getElementById('runAnalysisDemo');
analysisButton?.addEventListener('click',()=>{const stage=analysisButton.closest('.loader-demo-card').querySelector('.analysis-stage');const status=document.getElementById('analysisStatus'),percent=document.getElementById('analysisPercent'),bar=document.getElementById('analysisProgress');analysisButton.disabled=true;analysisButton.textContent='Analyzing…';stage.classList.add('is-running');bar.style.width='0%';let value=0;status.textContent='Analyzing learning attributes';const timer=window.setInterval(()=>{value=Math.min(100,value+5);bar.style.width=value+'%';percent.textContent=value+'%';if(value>=100){clearInterval(timer);status.textContent='Analysis completed';percent.textContent='Demo process finished';analysisButton.disabled=false;analysisButton.textContent='Run analysis again';stage.classList.remove('is-running');showToast('Analysis demo completed. No real student data was processed.');}},100);});
/* Splash lifecycle is managed by js/splash-screen.js. */


// Animate chart previews when they enter the viewport; replays on re-entry.
(() => {
  const cards = document.querySelectorAll('.chart-type-card');
  if (!cards.length) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    cards.forEach(card => card.classList.add('is-chart-visible'));
    return;
  }
  if (!('IntersectionObserver' in window)) {
    cards.forEach(card => card.classList.add('is-chart-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('is-chart-visible');
        void entry.target.offsetWidth;
        entry.target.classList.add('is-chart-visible');
      } else {
        entry.target.classList.remove('is-chart-visible');
      }
    });
  }, { threshold: 0.28, rootMargin: '0px 0px -35px 0px' });
  cards.forEach(card => observer.observe(card));
})();

// Search/filter the complete chart pattern catalog.
const chartCatalogSearch = document.getElementById('chartCatalogSearch');
const chartCatalogGrid = document.getElementById('chartCatalogGrid');
const chartNoResults = document.getElementById('chartNoResults');
chartCatalogSearch?.addEventListener('input', () => {
  const query = chartCatalogSearch.value.trim().toLowerCase();
  let visible = 0;
  chartCatalogGrid?.querySelectorAll('.chart-type-card').forEach(card => {
    const match = card.textContent.toLowerCase().includes(query);
    card.hidden = !match;
    if (match) visible += 1;
  });
  if (chartNoResults) chartNoResults.hidden = visible !== 0;
});


// Keep sidebar navigation predictable when switching between showcase pages.
if (!window.eduverseSidebarNavScrollReset) {
  window.eduverseSidebarNavScrollReset = true;
  document.querySelectorAll('#sidebar .nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const nav = document.querySelector('#sidebar .nav-list');
      if (nav) nav.scrollTop = 0;
      const drawer = document.getElementById('sidebar');
      if (window.matchMedia('(max-width: 760px)').matches) drawer?.classList.remove('open');
    });
  });
}



// Navigation layout controller: exactly two layouts, left sidebar and top navigation.
(() => {
  const shell = document.querySelector('.app-shell');
  const sidebar = document.getElementById('sidebar');
  const main = document.querySelector('.main-area');
  const topbar = main?.querySelector('.topbar');
  const brand = sidebar?.querySelector('.brand');
  const nav = sidebar?.querySelector('.nav-list');
  const actions = topbar?.querySelector('.top-actions');
  const accountWrap = document.getElementById('accountMenuWrap');
  const accountTrigger = document.getElementById('accountMenuTrigger');
  const headerAvatar = actions?.querySelector(':scope > .avatar');
  const accountOriginal = accountWrap ? { parent: accountWrap.parentNode, next: accountWrap.nextSibling } : null;
  const options = [...document.querySelectorAll('[data-sidebar-layout]')];
  if (!shell || !sidebar || !main || !topbar || !brand || !nav || !actions) return;

  const key = 'eduverse-sidebar-layout';
  const allowed = new Set(['left', 'top']);
  const original = {
    brandParent: brand.parentNode, brandNext: brand.nextSibling,
    navParent: nav.parentNode, navNext: nav.nextSibling,
    actionsParent: actions.parentNode, actionsNext: actions.nextSibling
  };

  let topNav = document.getElementById('eduverseTopNavigation');
  if (!topNav) {
    topNav = document.createElement('header');
    topNav.id = 'eduverseTopNavigation';
    topNav.className = 'eduverse-top-navigation';
    shell.insertBefore(topNav, main);
  }

  // Hybrid navigation: primary destinations stay visible; related pages are grouped.
  const originalNavChildren = [...nav.childNodes];
  const navTitleCache = new WeakMap();
  originalNavChildren.forEach(node => {
    if (node.nodeType === 1 && node.matches('.nav-item')) {
      navTitleCache.set(node, node.getAttribute('title'));
    }
  });
  function syncTopNavTitles(isTop) {
    originalNavChildren.forEach(node => {
      if (node.nodeType !== 1 || !node.matches('.nav-item')) return;
      if (isTop) node.removeAttribute('title');
      else {
        const originalTitle = navTitleCache.get(node);
        if (originalTitle) node.setAttribute('title', originalTitle);
      }
    });
    if (isTop) {
      // Top navigation must never expose native browser hover labels.
      topNav.querySelectorAll('[title]').forEach(element => {
        if (!element.dataset.nexoraOriginalTitle) {
          element.dataset.nexoraOriginalTitle = element.getAttribute('title');
        }
        element.removeAttribute('title');
      });
      topNav.querySelectorAll('.nav-item, .nexora-nav-group-trigger').forEach(element => {
        element.removeAttribute('data-tooltip');
      });
    } else {
      topNav.querySelectorAll('[data-nexora-original-title]').forEach(element => {
        element.setAttribute('title', element.dataset.nexoraOriginalTitle);
        delete element.dataset.nexoraOriginalTitle;
      });
    }
  }
  const navGroups = [
    { id: 'templates', label: 'Templates', pages: ['form', 'detail', 'login'] },
    { id: 'design', label: 'Design System', pages: ['loaders', 'charts', 'buttons', 'icons', 'modals', 'typography', 'states'] }
  ];
  const groupElements = [];
  const navTriggers = [];

  function createNavGroup(group) {
    const items = originalNavChildren.filter(node =>
      node.nodeType === 1 && node.classList?.contains('nav-item') &&
      group.pages.includes(node.dataset.page)
    );
    if (!items.length) return null;

    const wrap = document.createElement('div');
    wrap.className = 'nexora-nav-group';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'nexora-nav-group-trigger';
    trigger.textContent = group.label;
    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    const chevron = document.createElement('span');
    chevron.className = 'nexora-nav-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = '▾';
    trigger.append(chevron);

    const panel = document.createElement('div');
    panel.className = 'nexora-nav-group-panel';
    panel.hidden = true;
    panel.id = `nexora-nav-${group.id}-panel`;
    trigger.setAttribute('aria-controls', panel.id);
    items.forEach(item => panel.append(item));
    // Keep references so items can be moved back into their dropdown after
    // switching to the sidebar layout (which restores the original nav list).
    group.panel = panel;
    group.items = items;
    wrap.append(trigger, panel);

    const close = () => {
      panel.hidden = true;
      wrap.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    };
    trigger.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      const open = panel.hidden;
      groupElements.forEach(entry => entry.close());
      panel.hidden = !open;
      wrap.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    });
    panel.addEventListener('click', event => {
      if (event.target.closest('.nav-item')) close();
    });
    navTriggers.push(trigger);
    const entry = { wrap, close };
    groupElements.push(entry);
    return wrap;
  }

  const groupedPages = new Set(navGroups.flatMap(group => group.pages));
  const hybridNav = document.createElement('nav');
  hybridNav.className = 'nexora-hybrid-nav';
  hybridNav.setAttribute('aria-label', 'Main navigation');

  // Mobile navigation: one hamburger opens a left-side drawer containing
  // every primary link and grouped destination.
  const mobileNavToggle = document.createElement('button');
  mobileNavToggle.type = 'button';
  mobileNavToggle.className = 'nexora-mobile-nav-toggle';
  mobileNavToggle.setAttribute('aria-label', 'Buka menu navigasi');
  mobileNavToggle.setAttribute('aria-expanded', 'false');
  mobileNavToggle.setAttribute('aria-controls', 'nexoraMobileNavDrawer');
  mobileNavToggle.innerHTML = '<span aria-hidden="true">☰</span><span>Menu</span>';
  const mobileNavBackdrop = document.createElement('div');
  mobileNavBackdrop.className = 'nexora-mobile-nav-backdrop';
  mobileNavBackdrop.hidden = true;
  const mobileNavDrawer = document.createElement('aside');
  mobileNavDrawer.className = 'nexora-mobile-nav-drawer';
  mobileNavDrawer.id = 'nexoraMobileNavDrawer';
  mobileNavDrawer.setAttribute('aria-label', 'Navigasi utama');
  mobileNavDrawer.setAttribute('aria-hidden', 'true');
  const mobileNavHead = document.createElement('div');
  mobileNavHead.className = 'nexora-mobile-nav-head';
  mobileNavHead.innerHTML = '<strong>Navigasi</strong>';
  const mobileNavClose = document.createElement('button');
  mobileNavClose.type = 'button';
  mobileNavClose.className = 'nexora-mobile-nav-close';
  mobileNavClose.setAttribute('aria-label', 'Tutup menu navigasi');
  mobileNavClose.textContent = '×';
  mobileNavHead.append(mobileNavClose);
  mobileNavDrawer.append(mobileNavHead, hybridNav);
  topNav.append(mobileNavBackdrop, mobileNavDrawer, mobileNavToggle);

  function setMobileNavOpen(open) {
    mobileNavDrawer.classList.toggle('is-open', open);
    mobileNavBackdrop.hidden = !open;
    mobileNavToggle.setAttribute('aria-expanded', String(open));
    mobileNavDrawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('nexora-mobile-nav-open', open);
    if (open) mobileNavClose.focus();
    else if (mobileNavMedia.matches && !topNav.hidden) mobileNavToggle.focus();
  }
  mobileNavToggle.addEventListener('click', () => setMobileNavOpen(true));
  mobileNavClose.addEventListener('click', () => setMobileNavOpen(false));
  mobileNavBackdrop.addEventListener('click', () => setMobileNavOpen(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileNavDrawer.classList.contains('is-open')) setMobileNavOpen(false);
  });
  hybridNav.addEventListener('click', event => {
    if (event.target.closest('.nav-item')) setMobileNavOpen(false);
  });
  const mobileNavMedia = window.matchMedia('(max-width: 760px)');
  function syncNavigationViewport() {
    if (mobileNavMedia.matches) mobileNavDrawer.append(hybridNav);
    else {
      topNav.insertBefore(hybridNav, actions);
      setMobileNavOpen(false);
    }
  }
  mobileNavMedia.addEventListener?.('change', syncNavigationViewport);

  // Keep independent, frequently used destinations visible in the header.
  originalNavChildren.forEach(node => {
    if (node.nodeType !== 1) return;
    if (node.classList.contains('nav-item') && !groupedPages.has(node.dataset.page)) {
      hybridNav.append(node);
    } else if (node.classList.contains('nav-item') && groupedPages.has(node.dataset.page)) {
      // grouped items are inserted below in their declared group
    }
  });
  navGroups.forEach(group => {
    const element = createNavGroup(group);
    if (element) hybridNav.append(element);
  });

  function closeAllGroups() {
    groupElements.forEach(entry => entry.close());
  }
  document.addEventListener('click', event => {
    if (!hybridNav.contains(event.target)) closeAllGroups();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeAllGroups();
      if (hybridNav.isConnected) {
        const openTrigger = navTriggers.find(trigger => trigger.getAttribute('aria-expanded') === 'true');
        openTrigger?.focus();
      }
    }
  });

  function restore(node, parent, next) {
    if (!parent) return;
    if (next && next.parentNode === parent) parent.insertBefore(node, next);
    else parent.appendChild(node);
  }

  function apply(layout, persist = false) {
    if (!allowed.has(layout)) layout = 'left';
    shell.dataset.sidebarLayout = layout;
    if (layout === 'top') {
      syncTopNavTitles(true);
      topNav.hidden = false;
      sidebar.hidden = true;
      // Sidebar mode restores every original nav item to .nav-list. Re-home
      // grouped items into their dropdown panels whenever Top Navigation is
      // activated so dropdowns never become empty after a layout switch.
      navGroups.forEach(group => {
        if (group.panel && group.items) group.items.forEach(item => group.panel.append(item));
      });
      topNav.append(brand, actions);
      if (headerAvatar) headerAvatar.remove();
      if (accountWrap) actions.append(accountWrap);
      syncNavigationViewport();
      closeAllGroups();
      topbar.classList.add('topnav-secondary-hidden');
    } else {
      syncTopNavTitles(false);
      topNav.hidden = true;
      setMobileNavOpen(false);
      sidebar.hidden = false;
      topbar.classList.remove('topnav-secondary-hidden');
      restore(brand, original.brandParent, original.brandNext);
      nav.replaceChildren(...originalNavChildren);
      restore(nav, original.navParent, original.navNext);
      closeAllGroups();
      restore(actions, original.actionsParent, original.actionsNext);
      if (accountWrap && accountOriginal) restore(accountWrap, accountOriginal.parent, accountOriginal.next);
      if (headerAvatar && !headerAvatar.isConnected) actions.append(headerAvatar);
    }
    options.forEach(button => {
      const active = button.dataset.sidebarLayout === layout;
      button.classList.toggle('selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (persist) {
      try { localStorage.setItem(key, layout); } catch (_) {}
    }
  }

  let initial = 'left';
  try {
    const saved = localStorage.getItem(key);
    if (saved && allowed.has(saved)) initial = saved;
  } catch (_) {}
  apply(initial);

  options.forEach(button => button.addEventListener('click', () => {
    apply(button.dataset.sidebarLayout, true);
    if (typeof showToast === 'function') {
      showToast(button.dataset.sidebarLayout === 'top' ? 'Top navigation aktif' : 'Sidebar kiri aktif');
    }
  }));
})();
