/* mock.js — MOCK-ONLY state switching for the sign-in drawer (D5).
   Not production. The real drawer is the remote <tpml-auth> component, which
   drives the identify→OTP flow, the methods surface (1.5.0 `methods=`), brand
   skin and (host-driven) theme itself. */

function setStep(step) {
  document.querySelectorAll('.mockbar [data-step]').forEach((b) =>
    b.classList.toggle('on', b.dataset.step === step));
  document.body.setAttribute('data-step', step);
}

function setMethods(m) {
  document.querySelectorAll('.mockbar [data-methods]').forEach((b) =>
    b.classList.toggle('on', b.dataset.methods === m));
  document.body.setAttribute('data-methods', m);
}

function setPub(which) {
  document.querySelectorAll('.mockbar [data-pub]').forEach((b) =>
    b.classList.toggle('on', b.dataset.pub === which));
  document.documentElement.setAttribute('data-pub', which);
}

// Three-state theme toggle: system (no attribute) / forced light / forced dark.
// Only the dimmed page behind themes — the component card ships light-only.
function setTheme(mode) {
  document.querySelectorAll('.mockbar [data-theme]').forEach((b) =>
    b.classList.toggle('on', b.dataset.theme === mode));
  const root = document.documentElement;
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
}
