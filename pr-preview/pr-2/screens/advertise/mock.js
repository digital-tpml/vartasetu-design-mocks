/* mock.js — MOCK-ONLY state switching for the About / Advertise ComingSoon page.
   Not production. The real page is per-pub (/su/... or /my/...) + theme toggle. */

// Title toggle: su (Sudha) / my (Mayura). Sets data-pub on <html>; tokens
// re-resolve and the .pv-su/.pv-my spans + masthead swap.
function setPub(which) {
  document.querySelectorAll('.mockbar [data-pub]').forEach((b) =>
    b.classList.toggle('on', b.dataset.pub === which));
  document.documentElement.setAttribute('data-pub', which);
}

// Three-state theme toggle: system (no attribute) / forced light / forced dark.
function setTheme(mode) {
  document.querySelectorAll('.mockbar [data-theme]').forEach((b) =>
    b.classList.toggle('on', b.dataset.theme === mode));
  const root = document.documentElement;
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
}
