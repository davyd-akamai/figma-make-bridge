# Maintainer notes

Repo-level and maintainer-only. Nothing here ships in `dist/` or `guidelines/`.

## Responsive styles: no utility pairs on the same property

Figma Make loads its own Tailwind after our styles.css. Its later
.hidden, .flex, .flex-col and similar utilities have the same
specificity as ours and override our tablet:* / desktop:* rules.
This hid the side navigation and left the header in the mobile
layout on wide screens (fixed in the next release after 0.1.16).

Rules for every component, new or changed:
- Never put a base utility and a tablet:/desktop:/md:/lg: utility
  on the same element for the same property (for example
  "hidden desktop:block", "flex-col desktop:flex-row",
  "px-4 desktop:px-6").
- For any layout that changes with width, define one fmb-* class in
  src/library.css with its media query next to it. Keep the 600px
  (tablet) and 960px (desktop) breakpoints.
- Use tokens inside those classes (var(--global-spacing-*), alias
  variables). No new hardcoded px or hex values except breakpoints.
- Before finishing a component, render it in a test page with
  Tailwind imported before AND after figma-make-bridge/styles.css, at
  1200px and 800px. All four cases must give the same, correct result.

## Handing a component over for review

When a component (or change) is ready and you are waiting for the user to
verify it, start the dev server (`npm run dev`) yourself and share the link
(for example http://localhost:5173/) in the same message, with the name of
the preview section to look at. Never ask the user to start it. If the port
is taken, use another and say which. Stop only servers you started.

## Component done checklist

A component is done only when all of these are in (for the user-approved version):
- [ ] `components/<Name>.tsx`, exported from `index.ts`, Figma node cited in the header comment.
- [ ] Labelled section in `src/App.tsx` (new icons also in its import and `ALL_ICONS`).
- [ ] Browser-verified against the Figma screenshot (console, every state).
- [ ] `guidelines/components/<name>.md` and its row in `guidelines/components/overview.md`.
- [ ] `GUIDELINES.md` build entry and roadmap item; `COVERAGE.md` and `docs/library-progress.html` updated; `tokens/SOURCES.md` row.
- [ ] **Docs-site page** (do not skip, do not treat as optional): `docs/components/<name>.html` + `<name>.js`, a card in `docs/index.html`, an entry in `docs/assets/shell.js`. Once the user approves the component in the preview, build it or ask to build it. Link the release-note entry to it.
- [ ] Release-note entry (show the draft in chat and wait for confirmation first).

## Releasing

Release notes (`docs/release-notes.html`) head the unpublished version as
"<version> (planned)", e.g. "0.1.18 (planned)". When you publish a version:
- Remove " (planned)" from that version's heading in the same change as the
  version bump. Do it before or with the release commit, not later.
- The next entry then gets a new "<next version> (planned)" heading above it.
- Never add entries to a heading whose version is already on npm
  (`npm view figma-make-bridge version`). A published version is closed.
- Before adding any release-note entry, compare the top heading with the
  version on npm. If the top version is already published, first add a new
  section above it headed with the next version (published + 1) and
  "(planned)", and put the entry there. Keep adding to that "(planned)"
  section until it is published, then repeat.
