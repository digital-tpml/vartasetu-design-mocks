/* mock.js — MOCK-ONLY state switching for the combined subscribe screen.
   Not production. The real page derives all of this from ?from=su|my (the wall
   the reader arrived through) and the chrome theme toggle. */

// Which wall the reader arrived from. Production:
//   • neutral  → root data-pub="sumy" (House chrome), masthead "ವಾರ್ತಾಸೇತು",
//                neither single card leads.
//   • su | my  → root data-pub rebrands to that title, masthead + headline + the
//                single-issue price follow it, and its card leads (order) with the
//                ಶಿಫಾರಸು badge + recommended styling.
var FROM = {
  neutral: { pub: 'sumy', mast: 'ವಾರ್ತಾಸೇತು', small: 'ಮ್ಯಾಗಜಿನ್',          head: 'ಸುಧಾ ಮತ್ತು ಮಯೂರ — ಒಂದೇ ಕಡೆ ಚಂದಾ, ಮುದ್ರಿತ ಪ್ರತಿಯಂತೆಯೇ' },
  su:      { pub: 'su',   mast: 'ಸುಧಾ',        small: 'ಸಾಪ್ತಾಹಿಕ · ಚಂದಾ',    head: 'ಸುಧಾ ಚಂದಾ — ಮುದ್ರಿತ ಪ್ರತಿಯಂತೆಯೇ' },
  my:      { pub: 'my',   mast: 'ಮಯೂರ',        small: 'ಮಾಸಿಕ · ಚಂದಾ',        head: 'ಮಯೂರ ಚಂದಾ — ಮುದ್ರಿತ ಪ್ರತಿಯಂತೆಯೇ' },
};

function setFrom(which) {
  var cfg = FROM[which] || FROM.neutral;
  document.querySelectorAll('.mockbar [data-from]').forEach(function (b) {
    b.classList.toggle('on', b.dataset.from === which);
  });

  var root = document.documentElement;
  root.setAttribute('data-pub', cfg.pub);   // rebrand the whole shell
  root.setAttribute('data-from', which);     // drives the card reorder (CSS)
  document.getElementById('mast-kn').textContent = cfg.mast;
  document.getElementById('mast-small').textContent = cfg.small;
  document.getElementById('sc-h').textContent = cfg.head;

  // The from= card leads: recommended styling + the ಶಿಫಾರಸು badge.
  document.getElementById('tier-su').classList.toggle('sc-tier--rec', which === 'su');
  document.getElementById('tier-my').classList.toggle('sc-tier--rec', which === 'my');
  document.getElementById('badge-su').hidden = which !== 'su';
  document.getElementById('badge-my').hidden = which !== 'my';

  // The single-issue quiet link follows the arrived-from title (su ₹25 / my ₹45).
  document.getElementById('single-link').textContent = which === 'my'
    ? 'ಈ ಸಂಚಿಕೆ ಮಾತ್ರ ₹45 ಖರೀದಿಸಿ →'
    : 'ಈ ಸಂಚಿಕೆ ಮಾತ್ರ ₹25 ಖರೀದಿಸಿ →';
}

// Three-state theme toggle: system (no attribute) / forced light / forced dark.
function setTheme(mode) {
  document.querySelectorAll('.mockbar [data-theme]').forEach(function (b) {
    b.classList.toggle('on', b.dataset.theme === mode);
  });
  var root = document.documentElement;
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
}

// The production chrome's own light/dark button (whead-util). Mirrors the mockbar
// theme control: flips between forced light and forced dark from the current state.
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-theme-toggle]');
  if (!b) return;
  var cur = document.documentElement.getAttribute('data-theme');
  var eff = (cur === 'dark' || cur === 'light')
    ? cur
    : (window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  setTheme(eff === 'dark' ? 'light' : 'dark');
});
