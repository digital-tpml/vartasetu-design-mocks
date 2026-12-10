/* mock.js — MOCK-ONLY for the HD deep-zoom view (F4). Not production.
   The real ZoomViewer drives OpenSeadragon (tile streaming, pan, pinch); here
   the +/−/fit buttons just scale the page image so the chrome is operable. */

let z = 1.6;
const page = () => document.getElementById('zoomPage');
function apply() { z = Math.min(3.2, Math.max(1, z)); page().style.setProperty('--z', z.toFixed(3)); }
function zoomBy(f) { z *= f; apply(); }
function fitPage() { z = 1; apply(); }

function setTheme(mode) {
  document.querySelectorAll('.mockbar [data-theme]').forEach((b) =>
    b.classList.toggle('on', b.dataset.theme === mode));
  const root = document.documentElement;
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
}
