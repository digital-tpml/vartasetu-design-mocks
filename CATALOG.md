# Mock catalogue — the master checklist

Every screen we'll mock, with its **states**, mapped to the production source.
This is the definitive list we build against and tick off. Scope: **reading +
commerce + account core**, plus the static/marketing pages. Admin, `/lab/*`,
`/api/*`, `/auth/*` endpoints, and `reader-fragment` are **out of scope**.

## Conventions (apply to EVERY screen — stated once)
- **Responsive from one file:** each screen ships desktop (≥1024px) **and** mobile
  (~375px) from a single responsive page (viewport toggle in the mock bar). Not
  separate files.
- **Both themes:** every screen must be designed in **light and dark** (tokens
  already carry both; the designer verifies both via the theme toggle).
- **Brand:** `su` (Sudha) + `my` (Mayura) unless noted; `house` = neutral `sumy`.
- **States:** listed per screen; the mock harness exposes them as a switch (like
  the flipbook's free/subscriber/register/metering switch).
- **Status:** ✅ built · ◻ planned.
- **Reader state matrix** (referenced below as "RSM"): `guest · signed-in(free) ·
  metered · subscriber · expired`.

---

## A. Reading surfaces — `web-edition`

| ID | Screen | States | Brand | Status | Maps to |
|----|--------|--------|-------|--------|---------|
| R1 | **Home** | guest · signed-in · subscriber | su, my | ◻ | `/[pub]/index.astro`, `Row.astro`, cover/section rows |
| R2 | **Issue contents** ("In this issue" / TOC) | guest · subscriber | su, my | ◻ | `/[pub]/[date]/index.astro` |
| R3 | **Article + paywall** (text reader) | RSM (all 5) + scroll-cadence (below) | su (mock) | ✅ | `/[pub]/[date]/[slug].astro`, `Paywall.tsx`, `InfiniteReader.tsx`, `ArticleTools.tsx` → `screens/article-paywall/` |
| R4 | **Section landing** | guest · subscriber (locked badges) | su, my | ◻ | `/[pub]/section/[key].astro` |
| R5 | **Author hub** (cross-edition) | — | su, my | ◻ | `/[pub]/author/[slug].astro` |
| R6 | **Tag hub** | — | su, my | ◻ | `/[pub]/tag/[slug].astro` |
| R7 | **Library / past editions** | guest · subscriber | su, my | ◻ | `/[pub]/issues.astro` |

**R3 scroll-reader paywall cadence** (a rhythm, not one card — design each):
`AppendedWall` (every 3rd gated) · `EndFreeCard` · `EndOfIssueCard` ·
earlier-in-issue back-link · subscriber = infinite scroll vs guest = finite end.

---

## B. Flipbook — `emagazine`

| ID | Screen | States | Brand | Status | Maps to |
|----|--------|--------|-------|--------|---------|
| F1 | **Flipbook reader + paywall** | free · subscriber · register · metering | su, my | ✅ | `App.tsx` / `Viewer.tsx` / `PageGate.tsx` |
| F2 | **Flipbook landing** (cover + issue picker) | guest · subscriber | su, my | ◻ | `Home.tsx`, `ArchiveGrid.tsx`, `Calendar.tsx` |
| F3 | **All-pages grid** (thumbnails) | — | su, my | ◻ | `Grid.tsx` |
| F4 | **HD deep-zoom view** ("look closer") | — | su, my | ◻ | `ZoomViewer.tsx` / `PageView.tsx` |

**F1 reading modes & behaviours** (model as toggles): single · spread (ಜೋಡಿ) ·
vertical-scroll · HD-zoom · immersive chrome auto-hide · swipe hint.

---

## C. Commerce — `web-edition`

| ID | Screen | States | Brand | Status | Maps to |
|----|--------|--------|-------|--------|---------|
| C1 | **Subscribe (combined)** | neutral · `?from=su` · `?from=my` | **house** + su + my + bundle cards | ✅ | `/magazine/sumy` *(new; replaces `/[pub]/subscribe.astro`)*, `theme.ts` |
| C2 | **Checkout** | guest · signed-in | su, my, bundle | ◻ | `/[pub]/checkout.astro`, `Checkout.tsx`, `AccountPay.tsx` |

---

## D. Account — `web-edition`

| ID | Screen | States | Brand | Status | Maps to |
|----|--------|--------|-------|--------|---------|
| D1 | **Account dashboard** | active-sub · expired · free/registered | su, my | ◻ | `/[pub]/account.astro` + islands below |
| D2 | **Receipts list** | — | su, my | ◻ | `/[pub]/account/receipts.astro` |
| D3 | **Receipt detail** | — | su, my | ◻ | `/[pub]/account/receipts/[id].astro` |
| D4 | **Privacy centre** | — | su, my | ◻ | `/[pub]/account/privacy.astro`, `/[pub]/privacy.astro`, `PrivacyCenter.tsx` |
| D5 | **Sign-in** | phone-OTP · email-OTP · google | house | ◻ | `/[pub]/login.astro`, `/auth/login` — surrounds the `<tpml-auth>` component (its **internals are off-limits**) |

**D1 account islands** (each a distinct module in the dashboard): `ReadingNow` ·
`ContinueReading` · `SavedShelf` · `Devices`.

---

## E. Static / marketing

| ID | Screen | States | Brand | Status | Maps to |
|----|--------|--------|-------|--------|---------|
| S1 | **Root / marketing landing** (bare domain) | — | house | ◻ | `/index.astro`, `/product.astro`, `/subscribe.astro` |
| S2 | **About** | — | su, my | ◻ | `/[pub]/about.astro` |
| S3 | **Advertise** | — | su, my | ◻ | `/[pub]/advertise.astro` |

---

## X. Cross-cutting behaviours (not pages — states/overlays the designer must style)

These appear across many screens; each listed screen's harness surfaces the
relevant ones. Tracked here so none is forgotten.

| ID | Behaviour | Where | Maps to |
|----|-----------|-------|---------|
| X1 | **Dark mode** | every screen | `tokens.css` (design, don't skip) |
| X2 | **Issue calendar / picker** overlay | flipbook, home | `Calendar.tsx`, `ArchiveGrid.tsx` |
| X3 | **Mobile overflow sheet** | flipbook, reader | `Sheet.tsx` |
| X4 | **Contents (ಪರಿವಿಡಿ) panel** | flipbook | `App.tsx` |
| X5 | **Text-view picker** | flipbook | `App.tsx` |
| X6 | **Auth drawer / inline OTP** | paywall, account, sign-in | `InlineAuth.tsx`, `EmbeddedAuth.tsx`, `ComponentAuth.tsx` |
| X7 | **Google One Tap** prompt | home, article | `OneTap.astro` |
| X8 | **Renewal nudge** | account, reader | `RenewalNudge.tsx` |
| X9 | **Welcome strip** (post-signup) | home | `WelcomeStrip.tsx` |
| X10 | **Resume-from-page** banner | flipbook | `App.tsx` |
| X11 | **Toasts** | everywhere | transient |
| X12 | **Empty / loading / fallback / coming-soon** | every list/reader | `Fallback.astro`, `ComingSoon.astro`, skeletons |

---

## Shared components (built once in `shared/`, reused by every screen)
- **Web header** — util strip + brand bar + section nav — `Shell.astro`
- **Footer** — `Shell.astro`
- **Article card**, **cover card**, **section row** — `Row.astro` + home/section blocks
- **Free badge** — `FreeBadge.astro`
- **Article tools bar** (size / save / share) — `ArticleTools.tsx`

---

## Out of scope (confirmed)
Admin (`/admin/*`, `CurationAdmin`, `HeroPicker`, `FreeAdmin`, `CoverPicker`,
`TocMapper`), `/lab/*`, `/api/*`, `/auth/*` endpoints, `reader-fragment`,
`robots`/`sitemap`, and the **`<tpml-auth>` component internals** (shared,
SRI-pinned — design *around* it, not inside it).

---

## Build order (proposed)
**Phase 1 (core value):** C1 Subscribe · R3 Article+paywall · R1 Home
**Phase 2:** R2 Contents · D1 Account · C2 Checkout · F2 Flipbook landing
**Phase 3:** R4 Section · R5 Author · R6 Tag · R7 Library · F3 Grid · F4 HD-zoom
**Phase 4:** D2–D5 receipts/privacy/sign-in · S1–S3 static/marketing

Count: **19 screens** (1 built) + 12 cross-cutting behaviours + 5 shared components.
