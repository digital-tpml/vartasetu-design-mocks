/* mock.js — MOCK-ONLY state switching for the combined subscribe screen.
   Not production. The real page derives these from ?from= and the theme toggle. */

// Which wall the reader arrived from. Neutral = no card leads; su/my adds the
// ಶಿಫಾರಸು badge + recommended styling to that brand's card (what ?from= does).
function setFrom(which) {
  document.querySelectorAll('.mockbar [data-from]').forEach((b) =>
    b.classList.toggle('on', b.dataset.from === which));

  const su = document.getElementById('tier-su');
  const my = document.getElementById('tier-my');
  const badgeSu = document.getElementById('badge-su');
  const badgeMy = document.getElementById('badge-my');

  su.classList.toggle('sc-tier--rec', which === 'su');
  my.classList.toggle('sc-tier--rec', which === 'my');
  badgeSu.hidden = which !== 'su';
  badgeMy.hidden = which !== 'my';

  // The single-issue quiet link follows the arrived-from title (su ₹25 / my ₹45).
  const link = document.getElementById('single-link');
  link.textContent = which === 'my'
    ? 'ಈ ಸಂಚಿಕೆ ಮಾತ್ರ ₹45 ಖರೀದಿಸಿ →'
    : 'ಈ ಸಂಚಿಕೆ ಮಾತ್ರ ₹25 ಖರೀದಿಸಿ →';
}

// Three-state theme toggle: system (no attribute) / forced light / forced dark.
function setTheme(mode) {
  document.querySelectorAll('.mockbar [data-theme]').forEach((b) =>
    b.classList.toggle('on', b.dataset.theme === mode));
  const root = document.documentElement;
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
}
