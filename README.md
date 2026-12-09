# Vartasetu Magazine — design mocks

Backend-free, prompt-editable mocks of the magazine UI (Sudha + Mayura), for the
product team to redesign. Changes come back as tracked diffs that engineering
stitches into the real apps case by case.

**Start here:** [`DESIGN-STANDARDS.md`](DESIGN-STANDARDS.md) — tokens, typography,
colour, the design contract. Read it before changing anything.

---

## Run it

From the repo root:

```powershell
npx serve .
```

Open the printed URL, then browse to a screen, e.g.
`…/screens/flipbook-reader/index.html`. (Needs internet once, for the Kannada
webfonts.) Or just double-click a screen's `index.html`.

---

## Layout

```
tokens.css              ← THE source of truth: colours, type, spacing, radius
base.css                ← shared primitives (reset, Kannada type rules, buttons)
mock.css                ← mock-harness styling only (state switcher) — not production
DESIGN-STANDARDS.md     ← the rules to share with the product team
shared/                 ← shared header/footer (added as screens need them)
screens/
  flipbook-reader/      ← ✅ flipbook reader + paywall (3 tiers)
    index.html          ·  the screen (same markup/classes as production)
    flipbook-reader.css ·  this screen's component styles (consumes tokens.css)
    mock.js             ·  mock-only state switching
    assets/             ·  placeholder page art
```

Every screen links, in order: `tokens.css` → `base.css` → `<screen>.css` →
`mock.css`.

---

## Screen catalogue

The full, authoritative list — every screen × its states × what it maps to —
lives in [`CATALOG.md`](CATALOG.md). **19 screens** (1 built) + 12 cross-cutting
behaviours + 5 shared components, covering reading + commerce + account +
static/marketing. Admin is out of scope.

Status so far:

| Screen | Status |
|---|---|
| F1 flipbook-reader | ✅ built |
| C1 subscribe-sumy (combined) | ✅ built |
| everything else | ◻ planned — see `CATALOG.md` |

> The subscription page is **one** combined screen (`C1`, `/magazine/sumy`), not
> per-title — both brand walls route there. See DESIGN-STANDARDS § 5.

---

## How a change flows back

1. Product team prompts changes against a screen (tokens for look, screen CSS for
   component detail), commits on a branch, opens a PR here.
2. Engineering reviews the diff and stitches it into the real app per
   DESIGN-STANDARDS § 8 (a token change → `theme.ts` + flipbook `:root`; a screen
   CSS change → that component's CSS).
3. The web-edition **Render-assertions CI** catches Kannada-layout breakage
   (e.g. the 11.5px floor) before anything ships.

## Mock-only files — do not port back
`mock.css`, every `mock.js`, and `assets/` exist only to drive the static
harness. The `<tpml-auth>` sign-in is shown as a placeholder button; its internals
are out of scope (shared, SRI-pinned component).
