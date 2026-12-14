/* ============================================================================
   mock.js — MOCK-ONLY behavior for the flipbook reader (F1). NOT production.
   Wires the state-switcher so a reviewer can flip theme, viewport (desktop vs
   the mobile unified header + bottom bar + Sudha drawer), the paywall tiers, and
   the contents / overflow overlays. In the real app this logic lives in React
   (emagazine/src/App.tsx: isTouch, pageReadable / pageLockTier / renderGate,
   Sheet, Grid, PageGate) — do NOT port this file back.
   ============================================================================ */
(function () {
  "use strict";

  var root = document.getElementById("root");

  // ── Theme (system / light / dark) — toggles data-theme on <html>; tokens.css
  //    carries the whole dark palette, so the whole reader + its overlays flip. ──
  window.setTheme = function (mode) {
    document.querySelectorAll('.mockbar [data-theme]').forEach(function (b) {
      b.classList.toggle("on", b.dataset.theme === mode);
    });
    if (mode === "system") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", mode);
  };

  // ── Viewport (desktop / mobile) — production decides this with isTouch; here
  //    the harness CSS keys off data-vp on #root. ──
  window.setVp = function (vp) {
    document.querySelectorAll('.mockbar [data-vp]').forEach(function (b) {
      b.classList.toggle("on", b.dataset.vp === vp);
    });
    root.setAttribute("data-vp", vp);
    // Close the mobile overlays when leaving mobile so they don't linger on desktop.
    if (vp !== "mobile") { toggleSheet(false); toggleContents(false); }
  };

  // ── Page state: "free" shows the two-page spread; the rest show the gate with
  //    the matching tier (subscriber / register / metering). ──
  var spreadFree = document.getElementById("spreadFree");
  var spreadGate = document.getElementById("spreadGate");
  var variants   = [].slice.call(document.querySelectorAll(".gate-variant"));
  var stateBtns  = [].slice.call(document.querySelectorAll(".mockbar [data-state]"));

  function setState(state) {
    var locked = state !== "free";
    spreadFree.hidden = locked;
    spreadGate.hidden = !locked;
    variants.forEach(function (v) { v.hidden = v.getAttribute("data-tier") !== state; });
    stateBtns.forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-state") === state); });
  }
  stateBtns.forEach(function (b) {
    b.addEventListener("click", function () { setState(b.getAttribute("data-state")); });
  });

  // ── Desktop ಪರಿವಿಡಿ side panel — toolbar button, mock switcher, close button. ──
  var tocPanel = document.getElementById("tocPanel");
  var tocBtn   = document.getElementById("tocBtn");
  var tocClose = document.getElementById("tocClose");
  var tocMock  = document.querySelector('.mockbar [data-toc="toggle"]');
  function toggleToc(force) {
    var show = typeof force === "boolean" ? force : tocPanel.hidden;
    tocPanel.hidden = !show;
    if (tocBtn) { tocBtn.classList.toggle("on", show); tocBtn.setAttribute("aria-pressed", String(show)); }
  }
  if (tocBtn)   tocBtn.addEventListener("click", function () { toggleToc(); });
  if (tocMock)  tocMock.addEventListener("click", function () { toggleToc(); });
  if (tocClose) tocClose.addEventListener("click", function () { toggleToc(false); });

  // ── Mobile overflow drawer (.su-sheet) — ⋯ in both the desktop toolbar and the
  //    mobile unified header, plus the mock switcher; backdrop/close dismiss. ──
  var sheetBackdrop = document.getElementById("sheetBackdrop");
  function toggleSheet(force) {
    var show = typeof force === "boolean" ? force : sheetBackdrop.hidden;
    sheetBackdrop.hidden = !show;
  }
  [].slice.call(document.querySelectorAll('[data-sheet="toggle"]')).forEach(function (b) {
    b.addEventListener("click", function () { toggleSheet(); });
  });
  sheetBackdrop.addEventListener("click", function (e) { if (e.target === sheetBackdrop) toggleSheet(false); });

  // ── Mobile ಪರಿವಿಡಿ contents sheet (.emag-contents) — bottom-bar cell + close. ──
  var contentsBackdrop = document.getElementById("contentsBackdrop");
  var contentsClose    = document.getElementById("contentsClose");
  function toggleContents(force) {
    var show = typeof force === "boolean" ? force : contentsBackdrop.hidden;
    contentsBackdrop.hidden = !show;
  }
  [].slice.call(document.querySelectorAll('[data-contents="toggle"]')).forEach(function (b) {
    b.addEventListener("click", function () { toggleContents(); });
  });
  if (contentsClose) contentsClose.addEventListener("click", function () { toggleContents(false); });
  contentsBackdrop.addEventListener("click", function (e) { if (e.target === contentsBackdrop) toggleContents(false); });

  // ── Reading mode (ಒಂದು / ಜೋಡಿ / ಸ್ಕ್ರಾಲ್) — sets data-mode on #deck; the CSS
  //    swaps the stage layout. Production decides this in the Viewer; here the
  //    toolbar seg + the mock switcher both drive it. ──
  var deck      = document.getElementById("deck");
  var modeBtns  = [].slice.call(document.querySelectorAll(".topbar .mode-btn"));
  var modeMock  = [].slice.call(document.querySelectorAll(".mockbar [data-setmode]"));
  var sheetModes = [].slice.call(document.querySelectorAll(".su-sheet__mode"));
  function setMode(mode) {
    if (deck) deck.setAttribute("data-mode", mode);
    modeBtns.forEach(function (b) {
      var on = b.getAttribute("data-mode") === mode;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on));
    });
    modeMock.forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-setmode") === mode); });
    // Mobile sheet offers single + scroll; a paged mode (single/double) reads as ಒಂದು.
    sheetModes.forEach(function (b) {
      var sm = b.getAttribute("data-sheetmode");
      var active = sm === "scroll" ? mode === "scroll" : mode !== "scroll";
      b.classList.toggle("is-active", active);
    });
  }
  modeBtns.forEach(function (b) { b.addEventListener("click", function () { setMode(b.getAttribute("data-mode")); }); });
  modeMock.forEach(function (b) { b.addEventListener("click", function () { setMode(b.getAttribute("data-setmode")); }); });
  sheetModes.forEach(function (b) {
    b.addEventListener("click", function () { setMode(b.getAttribute("data-sheetmode")); toggleSheet(false); });
  });

  // ── ಸಂಚಿಕೆಗಳು issue picker (centred modal) — toolbar button, mock switcher,
  //    close button + backdrop/Esc dismiss. ──
  var issuesBackdrop = document.getElementById("issuesBackdrop");
  var issuesBtn      = document.getElementById("issuesBtn");
  var issuesClose    = document.getElementById("issuesClose");
  function toggleIssues(force) {
    var show = typeof force === "boolean" ? force : issuesBackdrop.hidden;
    issuesBackdrop.hidden = !show;
    if (issuesBtn) issuesBtn.classList.toggle("on", show);
    // Opened from the overflow sheet (ಸಂಚಿಕೆ ಬದಲಿಸಿ) — close that first so it doesn't sit over the modal.
    if (show) toggleSheet(false);
  }
  if (issuesBtn) issuesBtn.addEventListener("click", function () { toggleIssues(); });
  [].slice.call(document.querySelectorAll('[data-issues="toggle"]')).forEach(function (b) {
    b.addEventListener("click", function () { toggleIssues(); });
  });
  if (issuesClose) issuesClose.addEventListener("click", function () { toggleIssues(false); });
  issuesBackdrop.addEventListener("click", function (e) { if (e.target === issuesBackdrop) toggleIssues(false); });

  // ── Page drawer (the "Show thumbnails" filmstrip) — the tab + the mock switcher
  //    expand/collapse the horizontal reel. ──
  var filmTab  = document.getElementById("filmstripTab");
  var filmList = document.getElementById("filmstripList");
  var filmCaret = filmTab ? filmTab.querySelector(".filmstrip-caret") : null;
  function toggleFilm(force) {
    var show = typeof force === "boolean" ? force : filmList.hidden;
    filmList.hidden = !show;
    if (filmTab) {
      filmTab.setAttribute("aria-expanded", String(show));
      filmTab.title = show ? "Hide thumbnails" : "Show thumbnails";
    }
    if (filmCaret) filmCaret.textContent = show ? "▾" : "▴";
  }
  if (filmTab) filmTab.addEventListener("click", function () { toggleFilm(); });
  [].slice.call(document.querySelectorAll('[data-film="toggle"]')).forEach(function (b) {
    b.addEventListener("click", function () { toggleFilm(); });
  });

  // ── Mobile thumbnail drawer — the phone counterpart to the filmstrip. Rises from
  //    the page chip; its reel is cloned from #filmstripList (one source of truth),
  //    scrolled to the current page on open. Close via ✕, backdrop or Esc. ──
  var mthumbsBackdrop = document.getElementById("mthumbsBackdrop");
  var mthumbsReel     = document.getElementById("mthumbsReel");
  var mthumbsClose    = document.getElementById("mthumbsClose");
  var mthumbsFilled   = false;
  function fillMthumbs() {
    if (mthumbsFilled || !mthumbsReel || !filmList) return;
    [].slice.call(filmList.querySelectorAll(".filmstrip-cell")).forEach(function (c) {
      mthumbsReel.appendChild(c.cloneNode(true));
    });
    mthumbsFilled = true;
  }
  function toggleMthumbs(force) {
    if (!mthumbsBackdrop) return;
    var show = typeof force === "boolean" ? force : mthumbsBackdrop.hidden;
    if (show) fillMthumbs();
    mthumbsBackdrop.hidden = !show;
    if (show) {
      var cur = mthumbsReel.querySelector(".filmstrip-cell.is-current");
      if (cur) mthumbsReel.scrollLeft = cur.offsetLeft - (mthumbsReel.clientWidth / 2) + (cur.offsetWidth / 2);
    }
  }
  [].slice.call(document.querySelectorAll('[data-mthumbs="toggle"]')).forEach(function (b) {
    b.addEventListener("click", function () { toggleMthumbs(); });
  });
  if (mthumbsClose) mthumbsClose.addEventListener("click", function () { toggleMthumbs(false); });
  if (mthumbsBackdrop) mthumbsBackdrop.addEventListener("click", function (e) { if (e.target === mthumbsBackdrop) toggleMthumbs(false); });

  // Esc closes whichever overlay is open.
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (mthumbsBackdrop && !mthumbsBackdrop.hidden) toggleMthumbs(false);
    else if (!issuesBackdrop.hidden) toggleIssues(false);
    else if (!sheetBackdrop.hidden) toggleSheet(false);
    else if (!contentsBackdrop.hidden) toggleContents(false);
    else if (filmList && !filmList.hidden) toggleFilm(false);
  });

  // ── Gutter arrows cycle the demo states so the reviewer can click through. ──
  var order = ["free", "subscriber", "register", "metering"], idx = 0;
  var prev = document.querySelector(".nav-prev");
  var next = document.querySelector(".nav-next");
  if (prev) prev.addEventListener("click", function () { idx = (idx + order.length - 1) % order.length; setState(order[idx]); });
  if (next) next.addEventListener("click", function () { idx = (idx + 1) % order.length; setState(order[idx]); });

  // Initial state.
  setState("free");
})();
