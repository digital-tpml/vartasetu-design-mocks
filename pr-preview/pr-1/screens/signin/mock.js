/* mock.js — MOCK-ONLY state switching for the sign-in drawer (D5).
   Not production. The real drawer is the remote <tpml-auth> component (pinned
   1.5.0), mounted by EmbeddedAuth; it drives the methods picker (1.5.0 `methods=`),
   the identify→OTP flow, brand skin and (host-driven) theme itself. Google One Tap
   here is a SIMULATED stand-in — the live path is GSI (OneTap.astro). */

// data-step: identify (methods pick) | otp (code entry) | error (wrong-code retry)
function setStep(step) {
  document.querySelectorAll('.mockbar [data-step]').forEach((b) =>
    b.classList.toggle('on', b.dataset.step === step));
  document.body.setAttribute('data-step', step);
}

// data-methods: full (email·mobile·Google) | phone (mobile-OTP only)
function setMethods(m) {
  document.querySelectorAll('.mockbar [data-methods]').forEach((b) =>
    b.classList.toggle('on', b.dataset.methods === m));
  document.body.setAttribute('data-methods', m);
}

// data-google: returning (live Google session → personalised "continue as" chip)
// | new (no session → plain "continue with Google"). Sample persona, never a real
// account — the live chip's name/email/photo come from GSI, which we don't embed.
function setGoogle(state) {
  document.querySelectorAll('.mockbar [data-google]').forEach((b) =>
    b.classList.toggle('on', b.dataset.google === state));
  document.body.setAttribute('data-google', state);
}

// Simulated Google One Tap bubble — on | off (shown once per session in production)
function setOneTap(state) {
  document.querySelectorAll('.mockbar [data-onetap]').forEach((b) =>
    b.classList.toggle('on', b.dataset.onetap === state));
  document.body.setAttribute('data-onetap', state);
}

function setPub(which) {
  document.querySelectorAll('.mockbar [data-pub]').forEach((b) =>
    b.classList.toggle('on', b.dataset.pub === which));
  document.documentElement.setAttribute('data-pub', which);
}

// Three-state theme toggle: system (no attribute) / forced light / forced dark.
// The drawer + component are HOST-THEMED (embedded-auth.css maps Shell tokens into
// the component), so the whole drawer follows the toggle — not just the page behind.
function setTheme(mode) {
  document.querySelectorAll('.mockbar [data-theme]').forEach((b) =>
    b.classList.toggle('on', b.dataset.theme === mode));
  const root = document.documentElement;
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
}
