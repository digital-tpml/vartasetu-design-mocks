# Vartasetu Design Screens — handover

A living catalogue of the magazine's UI — every Sudha + Mayura screen (home, reader, paywall, account, flipbook…) in light and dark, built from real staging content. It's a sandbox for proposing UI changes before engineering ports them into the product.

- **Live:** https://digital-tpml.github.io/vartasetu-design-mocks/
- **Repo:** `digital-tpml/vartasetu-design-mocks` (branch `master`)

You can refer to https://vartasetu-magazine.tpml.in for the current design wired with the backend.

## To make a change

1. Clone, then from the repo root run `npx serve .` (or `python -m http.server`) and open a screen.
2. Prompt the AI: *"on the article screen, remove the tags row"* — it edits that screen's HTML/CSS.
3. Review in the browser (use the mockbar dock, bottom-right, to flip theme / brand / reader state).
4. Commit on a branch and open a PR.

## Preview a PR

Open a PR → in ~1–2 min the changes can be previewed at `…/pr-preview/pr-<N>/` — click to review the actual rendered screen, no setup. It updates on each push and disappears when the PR closes.

## Guardrails

- Numbers stay in Western digits (0–9), never Kannada numerals.
- Don't shrink Kannada text below 11.5px (hard CI floor).
- Don't restyle the sign-in component — it's a shared, locked widget.
- Content is real + public — treat it as published.
