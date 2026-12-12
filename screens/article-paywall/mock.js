/* mock.js — MOCK-ONLY state switching for the article + paywall screen.
   Not production. The real page derives the reader state server-side (entitlement
   + meter + lapsed) and the text size from ArticleTools. */

const STATES = {
  // state     bodyGated  bylineLock  freeBadge  show...                       endfree  pageOpen wallUp
  // pageOpen: the printed PAGE (48 > free-preview 5) opens only for a subscriber;
  // everyone else sees the locked "ಚಂದಾದಾರರಿಗೆ" scan tile / bar slot.
  // wallUp: a paywall card is on screen → the bottom bar slides out (12c/#3).
  subscriber: { gated: false, lock: false, badge: false, show: ['pw-sub'],            endfree: false, pageOpen: true,  wallUp: false },
  free:       { gated: false, lock: false, badge: true,  show: ['pw-free'],           endfree: true,  pageOpen: false, wallUp: false },
  gated:      { gated: true,  lock: true,  badge: false, show: ['pw-wall-wrap'],      endfree: false, head: 'default', su3: true,  pageOpen: false, wallUp: true  },
  metered:    { gated: true,  lock: true,  badge: false, show: ['pw-wall-wrap'],      endfree: false, head: 'metered', su3: false, pageOpen: false, wallUp: true  },
  lapsed:     { gated: true,  lock: true,  badge: false, show: ['pw-lapsed'],         endfree: false, pageOpen: false, wallUp: true  },
};

const PW_BLOCKS = ['pw-sub', 'pw-free', 'pw-wall-wrap', 'pw-lapsed'];

function setState(name) {
  const s = STATES[name];
  if (!s) return;
  document.querySelectorAll('.mockbar [data-state]').forEach((b) =>
    b.classList.toggle('on', b.dataset.state === name));

  // Body fade (the .gated mask) + byline lock + eyebrow free badge.
  document.getElementById('art-body').classList.toggle('gated', s.gated);
  document.getElementById('byline-lock').hidden = !s.lock;
  document.getElementById('free-badge').hidden = !s.badge;

  // Exactly one paywall block visible.
  PW_BLOCKS.forEach((id) => { document.getElementById(id).hidden = !s.show.includes(id); });

  // Wall internals: which head line, and whether the register box shows.
  if (s.show.includes('pw-wall-wrap')) {
    document.getElementById('pw-head-default').hidden = s.head !== 'default';
    document.getElementById('pw-head-metered').hidden = s.head !== 'metered';
    document.getElementById('pw-su3').hidden = !s.su3;
  }

  // End-of-free banner (free reader only).
  document.getElementById('pw-endfree').hidden = !s.endfree;

  // Printed-page image-view (scan rail desktop + bottom bar mobile):
  //   • scan tile / bar slot → locked unless the reader is entitled to the page.
  //   • the bottom bar slides out while a paywall card is on screen.
  const tile = document.getElementById('scanrail-tile');
  if (tile) tile.classList.toggle('is-locked', !s.pageOpen);
  const mpage = document.getElementById('mbar-page');
  if (mpage) mpage.classList.toggle('is-locked', !s.pageOpen);
  const mbar = document.getElementById('mbar');
  if (mbar) mbar.classList.toggle('is-hidden', !!s.wallUp);
}

/* ArticleTools text-size stepper — STEPS [19,21,23], labels from production. */
const STEPS = [19, 21, 23];
const SIZE_LABEL = ['ಸಾಮಾನ್ಯ', 'ದೊಡ್ಡದು', 'ಅತಿ ದೊಡ್ಡದು'];
let step = 0;
function stepText(d) {
  step = Math.max(0, Math.min(STEPS.length - 1, step + d));
  document.getElementById('art-body').style.setProperty('--reader-fs', STEPS[step] + 'px');
  document.getElementById('size-read').textContent = SIZE_LABEL[step];
}

function toggleSave() {
  const btn = document.getElementById('save-btn');
  const on = btn.getAttribute('aria-pressed') !== 'true';
  btn.setAttribute('aria-pressed', String(on));
  btn.classList.toggle('is-on', on);
  document.getElementById('save-lbl').textContent = on ? 'ಉಳಿಸಲಾಗಿದೆ' : 'ಉಳಿಸಿ';
}

/* Three-state theme toggle: system (no attribute) / forced light / forced dark. */
function setTheme(mode) {
  document.querySelectorAll('.mockbar [data-theme]').forEach((b) =>
    b.classList.toggle('on', b.dataset.theme === mode));
  const root = document.documentElement;
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
}

// Initial state = free (matches the default-on button).
setState('free');
