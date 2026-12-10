/* mock.js — MOCK-ONLY state switching for the Sudha home screen.
   Not production. The real page derives isSub from the session (cookies / the
   ?state= review override) and the theme from the header toggle. Here a reader
   button flips body[data-reader] (CSS shows/hides the guest- vs subscriber-only
   chrome) and the theme buttons drive the three-state data-theme on <html>. */

// Guest vs subscriber. Guest = free-pages note, offer price, free card, the
// subscribe pill + band, and the "ಚಂದಾದಾರರಿಗೆ" lock clauses. Subscriber = the
// "ನೀವು ಚಂದಾದಾರರು" status line, with all conversion chrome and locks gone.
function setReader(which) {
  document.querySelectorAll('.mockbar [data-reader]').forEach((b) =>
    b.classList.toggle('on', b.dataset.reader === which));
  document.body.setAttribute('data-reader', which);
}

// Three-state theme toggle: system (no attribute) / forced light / forced dark.
function setTheme(mode) {
  document.querySelectorAll('.mockbar [data-theme]').forEach((b) =>
    b.classList.toggle('on', b.dataset.theme === mode));
  const root = document.documentElement;
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
}
