/* ============================================================================
   mock.js — MOCK-ONLY behavior. NOT part of production.
   Wires the state-switcher buttons so the designer can see every paywall state
   this screen can show. In the real app this logic lives in React
   (emagazine/src/App.tsx: pageReadable / pageLockTier / renderGate) — do NOT
   port this file back; it only exists to drive the static harness.
   ============================================================================ */
(function () {
  "use strict";

  var app   = document.getElementById("app");
  var leaf  = document.getElementById("leaf");
  var img   = document.getElementById("pageImg");
  var gate  = document.getElementById("gate");
  var variants = Array.prototype.slice.call(document.querySelectorAll(".gate-variant"));
  var stateBtns = Array.prototype.slice.call(document.querySelectorAll(".mockbar [data-state]"));

  // Show one page state: "free" shows the page image; any other shows the gate
  // overlay with the matching tier (subscriber / register / metering).
  function setState(state) {
    var locked = state !== "free";

    img.hidden  = locked;
    gate.hidden = !locked;
    leaf.classList.toggle("leaf-gate", locked);

    variants.forEach(function (v) {
      v.hidden = v.getAttribute("data-tier") !== state;
    });

    stateBtns.forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-state") === state);
    });
  }

  stateBtns.forEach(function (b) {
    b.addEventListener("click", function () { setState(b.getAttribute("data-state")); });
  });

  // Contents (ಪರಿವಿಡಿ) panel toggle — toolbar button, mock switcher, close button.
  var tocPanel = document.getElementById("tocPanel");
  var tocBtn   = document.getElementById("tocBtn");
  var tocClose = document.getElementById("tocClose");
  var tocMock  = document.querySelector('.mockbar [data-toc="toggle"]');

  function toggleToc(force) {
    var show = typeof force === "boolean" ? force : tocPanel.hidden;
    tocPanel.hidden = !show;
    if (tocBtn) {
      tocBtn.classList.toggle("on", show);
      tocBtn.setAttribute("aria-pressed", String(show));
    }
  }
  if (tocBtn)   tocBtn.addEventListener("click", function () { toggleToc(); });
  if (tocMock)  tocMock.addEventListener("click", function () { toggleToc(); });
  if (tocClose) tocClose.addEventListener("click", function () { toggleToc(false); });

  // Prev/next just cycle the demo states so the designer can click through them.
  var order = ["free", "subscriber", "register", "metering"];
  var idx = 0;
  var prev = document.querySelector(".nav-prev");
  var next = document.querySelector(".nav-next");
  if (prev) prev.addEventListener("click", function () { idx = (idx + order.length - 1) % order.length; setState(order[idx]); });
  if (next) next.addEventListener("click", function () { idx = (idx + 1) % order.length; setState(order[idx]); });

  // Start on the free page.
  setState("free");
})();
