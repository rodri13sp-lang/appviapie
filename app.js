// ============================================================
// VIGILANCIA A PIE · PWA
// ============================================================

const STORAGE_THEME = 'vap.theme';
const STORAGE_RECENT = 'vap.recent';

// ---------- STATE ----------
const state = {
  view: 'home',
  prevView: null,
  elementId: null,
  filter: 'ALL',
  search: '',
  expandedKey: null,
  recent: loadRecent(),
};

// ---------- DOM REFS ----------
const $ = (id) => document.getElementById(id);
const splash = $('splash');
const homeView = $('homeView');
const detailView = $('detailView');
const recentView = $('recentView');
const infoView = $('infoView');
const elemGrid = $('elemGrid');
const elemCount = $('elemCount');
const emptyHome = $('emptyHome');
const searchInput = $('searchInput');
const searchWrap = $('searchWrap');
const clearBtn = $('clearBtn');
const backBtn = $('backBtn');
const brandClick = $('brandClick');
const themeBtn = $('themeBtn');
const themeIcon = $('themeIcon');
const detailTitle = $('detailTitle');
const detailSub = $('detailSub');
const defectList = $('defectList');
const filtersEl = $('filters');
const recentList = $('recentList');
const recentCount = $('recentCount');
const recentClear = $('recentClear');
const emptyRecent = $('emptyRecent');
const topTitle = $('topTitle');
const topSub = $('topSub');
const installBanner = $('installBanner');
const installAcceptBtn = $('installAcceptBtn');
const installDismissBtn = $('installDismissBtn');

// ---------- HELPERS ----------
function getElementDefects(el) {
  const out = [];
  el.groups.forEach((g, gi) => {
    g.defects.forEach((d, di) => {
      out.push({
        key: `${el.id}-${gi}-${di}`,
        groupName: g.name,
        tolRef: g.tolRef || null,
        level: d.level,
        state: d.state,
        obs: d.obs,
      });
    });
  });
  return out;
}
function getCountsByLevel(defects) {
  const c = { ALL: defects.length, AL: 0, IL: 0, IAL: 0 };
  defects.forEach(d => c[d.level]++);
  return c;
}
function getLevelsPresent(defects) {
  const set = new Set(defects.map(d => d.level));
  return { AL: set.has('AL'), IL: set.has('IL'), IAL: set.has('IAL') };
}
function loadRecent() {
  try { return JSON.parse(localStorage.getItem(STORAGE_RECENT) || '[]'); } catch { return []; }
}
function saveRecent() {
  try { localStorage.setItem(STORAGE_RECENT, JSON.stringify(state.recent)); } catch {}
}
function pushRecent(id) {
  state.recent = [id, ...state.recent.filter(x => x !== id)].slice(0, 10);
  saveRecent();
}
function clearRecents() {
  state.recent = [];
  saveRecent();
  if (state.view === 'recent') renderRecent();
}
function haptic(ms = 10) {
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch {}
}

// ---------- THEME ----------
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem(STORAGE_THEME, theme); } catch {}
  // update theme-color meta to match
  const meta = document.querySelector('meta[name="theme-color"]:not([media])') ||
               document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#ffffff' : '#0e0f0e');
  themeIcon.innerHTML = theme === 'light'
    ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>';
}
function initTheme() {
  let theme = null;
  try { theme = localStorage.getItem(STORAGE_THEME); } catch {}
  if (!theme) {
    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  applyTheme(theme);
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
  haptic(15);
}

// ============================================================
// RENDER HOME
// ============================================================
function renderHome() {
  const q = state.search.trim().toLowerCase();
  const elements = DATA.map(el => {
    const defects = getElementDefects(el);
    let match = !q || el.name.toLowerCase().includes(q);
    let matchedDefects = defects.length;
    let matchedList = defects;
    if (q && !match) {
      matchedList = defects.filter(d =>
        d.groupName.toLowerCase().includes(q) ||
        d.obs.toLowerCase().includes(q)
      );
      matchedDefects = matchedList.length;
      match = matchedDefects > 0;
    }
    const lv = getLevelsPresent(matchedList);
    return { el, defects, match, matchedDefects, lv };
  }).filter(x => x.match);

  if (elements.length === 0) {
    elemGrid.innerHTML = '';
    elemCount.textContent = '';
    emptyHome.hidden = false;
    return;
  }
  emptyHome.hidden = true;
  elemCount.textContent = `· ${elements.length}/${DATA.length}`;

  elemGrid.innerHTML = elements.map(({ el, matchedDefects, lv }, i) => `
    <button class="tile" data-id="${el.id}" style="animation-delay:${Math.min(i,8) * 20}ms">
      <div class="top-row">
        <div class="icon">${el.icon}</div>
        <div class="lvl-strip" aria-label="Niveles presentes">
          <span class="lvl-dot IAL ${lv.IAL ? '' : 'empty'}" title="IAL"></span>
          <span class="lvl-dot IL ${lv.IL ? '' : 'empty'}" title="IL"></span>
          <span class="lvl-dot AL ${lv.AL ? '' : 'empty'}" title="AL"></span>
        </div>
      </div>
      <div>
        <div class="name">${el.name}</div>
        <div class="meta">
          <span><span class="n">${matchedDefects}</span> ${matchedDefects === 1 ? 'defecto' : 'defectos'}</span>
          <span class="arrow">→</span>
        </div>
      </div>
    </button>
  `).join('');

  elemGrid.querySelectorAll('.tile').forEach(t => {
    t.addEventListener('click', () => {
      haptic(8);
      goDetail(t.dataset.id);
    });
  });
}

// ============================================================
// RENDER DETAIL
// ============================================================
function renderDetail() {
  const el = DATA.find(e => e.id === state.elementId);
  if (!el) return;
  const allDefects = getElementDefects(el);
  const q = state.search.trim().toLowerCase();
  const counts = getCountsByLevel(allDefects);

  ['ALL','AL','IL','IAL'].forEach(k => {
    const node = $('cnt-' + k);
    if (node) node.textContent = counts[k];
  });

  detailTitle.textContent = el.name;
  detailSub.innerHTML = `
    <span><b>${counts.ALL}</b> total</span>
    <span style="color:var(--ial)"><b>${counts.IAL}</b> IAL</span>
    <span style="color:var(--il)"><b>${counts.IL}</b> IL</span>
    <span style="color:var(--al)"><b>${counts.AL}</b> AL</span>
  `;

  filtersEl.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('active', c.dataset.level === state.filter);
  });

  let visible = allDefects;
  if (state.filter !== 'ALL') visible = visible.filter(d => d.level === state.filter);
  if (q) {
    visible = visible.filter(d =>
      d.groupName.toLowerCase().includes(q) ||
      d.obs.toLowerCase().includes(q) ||
      d.level.toLowerCase().includes(q)
    );
  }

  if (visible.length === 0) {
    defectList.innerHTML = `<div class="empty"><div class="big">∅</div><div class="small">Sin resultados con este filtro</div></div>`;
    return;
  }

  const groups = [];
  const groupMap = new Map();
  visible.forEach(d => {
    if (!groupMap.has(d.groupName)) {
      const g = { name: d.groupName, tolRef: d.tolRef, items: [] };
      groupMap.set(d.groupName, g);
      groups.push(g);
    }
    groupMap.get(d.groupName).items.push(d);
  });

  defectList.innerHTML = groups.map(g => `
    <div class="group">
      <div class="group-head">${g.name}${g.tolRef ? ' · <span style="color:var(--accent);">con tolerancias</span>' : ''}</div>
      ${g.items.map(d => renderRow(d, g.tolRef, el.name)).join('')}
    </div>
  `).join('');

  bindRowEvents(el.name);
}

function renderRow(d, tolRef, elementName) {
  const expanded = state.expandedKey === d.key;
  const tol = tolRef ? TOLERANCES[tolRef] : null;
  const fichaText = `Elemento: ${elementName}\nDefecto: ${d.groupName}\nNivel: ${d.level}\nEstado: ${d.state}\nObservaciones: ${d.obs}`;
  return `
    <div class="row ${expanded ? 'expanded' : ''}" data-key="${d.key}" data-ficha="${encodeURIComponent(fichaText)}" role="button" tabindex="0">
      <div class="badge ${d.level}">${d.level}</div>
      <div class="row-main">
        <div class="row-defect">${d.groupName}</div>
        <div class="row-meta">
          <span class="state-pill ${d.state}">${d.state}</span>
        </div>
        <div class="row-obs">${d.obs}</div>
      </div>
      <div class="row-chev">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
      </div>
      ${expanded ? `
        <div class="panel">
          <h3>Observaciones</h3>
          <div class="obs-full">${d.obs}</div>

          <h3>Para la hoja de control · A-03</h3>
          <div class="ficha-block">
            <div class="ficha-row"><div class="ficha-label">Elemento</div><div class="ficha-val">${elementName}</div></div>
            <div class="ficha-row"><div class="ficha-label">Defecto</div><div class="ficha-val">${d.groupName}</div></div>
            <div class="ficha-row"><div class="ficha-label">Nivel</div><div class="ficha-val">${d.level}</div></div>
            <div class="ficha-row"><div class="ficha-label">Estado</div><div class="ficha-val">${d.state}</div></div>
          </div>
          <button class="copy-btn" data-copy="${encodeURIComponent(fichaText)}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
            Copiar para ficha
          </button>

          ${tol ? renderTolerances(tol) : ''}
        </div>
      ` : ''}
    </div>
  `;
}

function renderTolerances(tol) {
  return `
    <div class="tol-wrap">
      <div class="tol-title">${tol.title}</div>
      <div class="tol-sub">${tol.sub}</div>
      <div class="tol-table-scroll">
        <table class="tol-table">
          <thead>
            <tr>${tol.headers.map(h => `<th>${h}</th>`).join('')}</tr>
          </thead>
          ${tol.sections.map(sec => `
            <tbody>
              <tr><td colspan="${tol.headers.length}" style="padding-top:8px;border-bottom:0;">
                <span class="lvl ${sec.level}">${sec.level}</span>
              </td></tr>
              ${sec.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
            </tbody>
          `).join('')}
        </table>
      </div>
      ${tol.note ? `<div class="tol-note">${tol.note}</div>` : ''}
    </div>
  `;
}

// ---------- ROW EVENTS (tap + long-press) ----------
function bindRowEvents(elementName) {
  defectList.querySelectorAll('.row').forEach(r => {
    let pressTimer = null;
    let longPressed = false;

    const startPress = () => {
      longPressed = false;
      pressTimer = setTimeout(() => {
        longPressed = true;
        haptic(30);
        const ficha = decodeURIComponent(r.dataset.ficha);
        copyText(ficha);
        r.classList.add('copying');
        setTimeout(() => r.classList.remove('copying'), 500);
        showToast('Copiado al portapapeles');
      }, 500);
    };
    const cancelPress = () => {
      if (pressTimer) clearTimeout(pressTimer);
    };
    const onTap = (e) => {
      cancelPress();
      if (longPressed) { longPressed = false; return; }
      if (e.target.closest('.copy-btn')) return;
      if (e.target.closest('.tol-table-scroll')) return; // dont collapse on tol scroll
      haptic(6);
      const key = r.dataset.key;
      state.expandedKey = state.expandedKey === key ? null : key;
      renderDetail();
    };

    r.addEventListener('touchstart', startPress, { passive: true });
    r.addEventListener('touchend', onTap);
    r.addEventListener('touchcancel', cancelPress);
    r.addEventListener('touchmove', cancelPress, { passive: true });
    r.addEventListener('mousedown', startPress);
    r.addEventListener('mouseup', onTap);
    r.addEventListener('mouseleave', cancelPress);
  });

  defectList.querySelectorAll('.copy-btn').forEach(b => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const text = decodeURIComponent(b.dataset.copy);
      copyText(text);
      haptic(15);
      b.classList.add('copied');
      const original = b.innerHTML;
      b.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Copiado`;
      setTimeout(() => { b.classList.remove('copied'); b.innerHTML = original; }, 1600);
    });
  });
}

// ============================================================
// RENDER RECENT
// ============================================================
function renderRecent() {
  const items = state.recent
    .map(id => DATA.find(e => e.id === id))
    .filter(Boolean);
  recentCount.textContent = items.length ? `· ${items.length}` : '';
  recentClear.hidden = items.length === 0;
  if (items.length === 0) {
    recentList.innerHTML = '';
    emptyRecent.hidden = false;
    return;
  }
  emptyRecent.hidden = true;
  recentList.innerHTML = items.map(el => {
    const defects = getElementDefects(el);
    const counts = getCountsByLevel(defects);
    return `
      <button class="recent-item" data-id="${el.id}">
        <div class="ricon">${el.icon}</div>
        <div>
          <div class="rname">${el.name}</div>
          <div class="rmeta">IAL ${counts.IAL} · IL ${counts.IL} · AL ${counts.AL}</div>
        </div>
        <div class="arrow">→</div>
      </button>
    `;
  }).join('');
  recentList.querySelectorAll('.recent-item').forEach(b => {
    b.addEventListener('click', () => { haptic(8); goDetail(b.dataset.id); });
  });
}

// ============================================================
// COPY & TOAST
// ============================================================
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else fallbackCopy(text);
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch {}
  document.body.removeChild(ta);
}
let toastTimer = null;
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position: fixed; bottom: calc(var(--bottomnav-h) + var(--safe-bottom) + 16px);
      left: 50%; transform: translateX(-50%);
      background: var(--ink); color: var(--bg);
      padding: 10px 18px; border-radius: 999px;
      font-size: 12.5px; font-weight: 700;
      z-index: 200; opacity: 0; transition: opacity .2s;
      box-shadow: 0 6px 20px rgba(0,0,0,0.3);
      letter-spacing: 0.02em;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  requestAnimationFrame(() => { toast.style.opacity = '1'; });
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 1500);
}

// ============================================================
// NAVIGATION
// ============================================================
function setActiveNav(nav) {
  document.querySelectorAll('.navbtn').forEach(b => {
    b.classList.toggle('active', b.dataset.nav === nav);
  });
}
function hideAllViews() {
  homeView.hidden = true;
  detailView.hidden = true;
  recentView.hidden = true;
  infoView.hidden = true;
}
function goHome(focusSearch = false) {
  state.view = 'home';
  state.elementId = null;
  state.expandedKey = null;
  state.filter = 'ALL';
  hideAllViews();
  homeView.hidden = false;
  homeView.classList.remove('view', 'from-right', 'from-left');
  void homeView.offsetWidth;
  homeView.classList.add('view');
  backBtn.hidden = true;
  setActiveNav('home');
  topTitle.textContent = 'Vigilancia a pie';
  topSub.textContent = 'ADIF · IT-301-001-VIA-27';
  searchInput.placeholder = 'Buscar elemento o defecto…';
  renderHome();
  window.scrollTo({ top: 0 });
  if (focusSearch) setTimeout(() => searchInput.focus(), 100);
}
function goDetail(id) {
  state.view = 'detail';
  state.elementId = id;
  state.expandedKey = null;
  state.search = '';
  searchInput.value = '';
  searchWrap.classList.remove('has-value');
  pushRecent(id);
  hideAllViews();
  detailView.hidden = false;
  detailView.classList.remove('view', 'from-right', 'from-left');
  void detailView.offsetWidth;
  detailView.classList.add('view', 'from-right');
  backBtn.hidden = false;
  setActiveNav('home');
  const el = DATA.find(e => e.id === id);
  topTitle.textContent = el ? el.name : 'Detalle';
  topSub.textContent = 'Defectos catalogados';
  searchInput.placeholder = `Buscar en ${el ? el.name : 'elemento'}…`;
  renderDetail();
  window.scrollTo({ top: 0 });
}
function goRecent() {
  state.view = 'recent';
  hideAllViews();
  recentView.hidden = false;
  recentView.classList.remove('view', 'from-right', 'from-left');
  void recentView.offsetWidth;
  recentView.classList.add('view');
  backBtn.hidden = true;
  setActiveNav('recent');
  topTitle.textContent = 'Recientes';
  topSub.textContent = 'Últimos 10 consultados';
  renderRecent();
  window.scrollTo({ top: 0 });
}
function goInfo() {
  state.view = 'info';
  hideAllViews();
  infoView.hidden = false;
  infoView.classList.remove('view', 'from-right', 'from-left');
  void infoView.offsetWidth;
  infoView.classList.add('view');
  backBtn.hidden = true;
  setActiveNav('info');
  topTitle.textContent = 'Información';
  topSub.textContent = 'Acerca de · Leyenda · Atajos';
  window.scrollTo({ top: 0 });
}

// ============================================================
// EVENTS
// ============================================================
searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  searchWrap.classList.toggle('has-value', !!state.search);
  if (state.view === 'home') renderHome();
  else if (state.view === 'detail') renderDetail();
  else if (state.view !== 'home') {
    // searching from recent/info -> jump to home with the query
    goHome();
  }
});
clearBtn.addEventListener('click', () => {
  state.search = '';
  searchInput.value = '';
  searchWrap.classList.remove('has-value');
  searchInput.focus();
  if (state.view === 'home') renderHome();
  else if (state.view === 'detail') renderDetail();
});
backBtn.addEventListener('click', () => { haptic(8); goHome(); });
brandClick.addEventListener('click', () => goHome());
brandClick.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goHome(); }
});
themeBtn.addEventListener('click', toggleTheme);

filtersEl.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  state.filter = chip.dataset.level;
  state.expandedKey = null;
  haptic(8);
  renderDetail();
});

// Bottom nav
document.querySelectorAll('.navbtn').forEach(btn => {
  btn.addEventListener('click', () => {
    const nav = btn.dataset.nav;
    haptic(6);
    if (nav === 'home') goHome();
    else if (nav === 'search') goHome(true);
    else if (nav === 'recent') goRecent();
    else if (nav === 'info') goInfo();
  });
});

recentClear.addEventListener('click', () => {
  haptic(15);
  clearRecents();
});

// ============================================================
// SWIPE GESTURES (filters horizontal swipe)
// ============================================================
const SWIPE_THRESHOLD = 50;
let touchStartX = 0, touchStartY = 0, touchEndX = 0, touchEndY = 0;

defectList.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

defectList.addEventListener('touchend', (e) => {
  if (state.view !== 'detail') return;
  touchEndX = e.changedTouches[0].screenX;
  touchEndY = e.changedTouches[0].screenY;
  const dx = touchEndX - touchStartX;
  const dy = Math.abs(touchEndY - touchStartY);
  if (Math.abs(dx) < SWIPE_THRESHOLD || dy > 70) return; // horizontal only
  const order = ['ALL', 'IAL', 'IL', 'AL'];
  const idx = order.indexOf(state.filter);
  if (dx < 0 && idx < order.length - 1) {
    state.filter = order[idx + 1];
    state.expandedKey = null;
    haptic(12);
    renderDetail();
  } else if (dx > 0 && idx > 0) {
    state.filter = order[idx - 1];
    state.expandedKey = null;
    haptic(12);
    renderDetail();
  }
});

// ============================================================
// PWA INSTALL PROMPT
// ============================================================
let deferredInstall = null;
const STORAGE_INSTALL_DISMISSED = 'vap.install.dismissed';
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstall = e;
  let dismissed = false;
  try { dismissed = localStorage.getItem(STORAGE_INSTALL_DISMISSED) === '1'; } catch {}
  if (!dismissed && !window.matchMedia('(display-mode: standalone)').matches) {
    setTimeout(() => { installBanner.hidden = false; }, 2500);
  }
});
installAcceptBtn.addEventListener('click', async () => {
  if (!deferredInstall) { installBanner.hidden = true; return; }
  installBanner.hidden = true;
  deferredInstall.prompt();
  await deferredInstall.userChoice;
  deferredInstall = null;
});
installDismissBtn.addEventListener('click', () => {
  installBanner.hidden = true;
  try { localStorage.setItem(STORAGE_INSTALL_DISMISSED, '1'); } catch {}
});

// ============================================================
// SERVICE WORKER
// ============================================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js').catch(()=>{});
  });
}

// ============================================================
// INIT
// ============================================================
initTheme();
renderHome();
// hide splash
window.addEventListener('load', () => {
  setTimeout(() => {
    splash.classList.add('gone');
    setTimeout(() => splash.remove(), 350);
  }, 350);
});
