# Component Coverage

Tracks which Akamai CDS (`core-design-system`, `@akamai/cds-components`) components exist in `figma-make-bridge`, and which ones we plan to build. CDS is reference only (see [GUIDELINES.md](GUIDELINES.md)); this doc is the scoped to-do view, not a full CDS inventory — CDS components we have no plan to build are intentionally left out.

_Last updated: 2026-12-28. Source: local `core-design-system/packages/cds-components/src/components/` vs. `components/`._

## Built

| CDS component | Bridge component | Code Connect | Notes |
|---|---|---|---|
| badge | [Badge](components/Badge.tsx) | ✓ |  |
| breadcrumb | [Breadcrumbs](components/Breadcrumbs.tsx) | ✓ |  |
| calendar | [Calendar](components/Calendar.tsx) | ✓ | ISO-string values (`"YYYY-MM-DD"`, `"YYYY-MM"`); single/range, day/month view, `min`/`max`/`isDisabled`; optional presets list, time row (`TimePicker`s + time zone `Select`) and Cancel/Apply footer; no keyboard grid or today marker |
| button | [Button](components/Button.tsx) | ✓ | Tertiary / Launch / icon variants held back until Figma has swatches |
| checkbox | [Checkbox](components/Checkbox.tsx) | ✓ |  |
| content-panel | [ContentPanel](components/ContentPanel.tsx) | ✓ | Single panel only; no `content-panel-group`, no `stripe` |
| date-picker | [DatePicker](components/DatePicker.tsx) | ✓ | Icon-only trigger (as in Figma/CDS) + `Calendar` panel; single date only, no `has-time`/`display-time-zone` renames (`showTime`/`timeZones`), no `readonly`/`standalone`/`mode`/`tz`/`placement`; panel stays open after a pick (user decision), Apply/Cancel via `showActions`; flips above when short of room |
| drawer | [Drawer](components/Drawer.tsx) |  | Right side only |
| icon | [Icons](components/icons/index.tsx) | Partial | 47 exact-vector icons + 12 gradient illustrations (`*Illustration`, for ZeroErrorState); 40 of the 58 Code Connect-mapped (no `star` code icon exists) |
| modal | [Modal](components/Modal.tsx) | ✓ |  |
| notification-banner | [NotificationBanner](components/NotificationBanner.tsx) | ✓ |  |
| notification-toast | [Toast](components/Toast.tsx) | ✓ |  |
| numeric-spinner | [NumericSpinner](components/NumericSpinner.tsx) | ✓ | Single number; min/max/step, hold-to-repeat chevrons; behavior from CDS (Figma has static swatches only) |
| pagination | [Pagination](components/Pagination.tsx) | ✓ | `table`/`list` variants plus opt-in list selection mode; no numbered pages |
| progress-bar | [ProgressBar](components/ProgressBar.tsx) | ✓ | `value`/`max` + derived or explicit `state`; title/meta/description/link slots; no indeterminate mode |
| radio-button | [RadioButton](components/RadioButton.tsx) | ✓ | No `RadioGroup` wrapper (deliberate) |
| search-field | [Search](components/Search.tsx) | ✓ |  |
| select | [Select](components/Select.tsx) | ✓ |  |
| side-nav | [SideNavigation](components/SideNavigation.tsx) |  |  |
| switch | [Switch](components/Switch.tsx) | ✓ | No read-only state |
| table | [Table](components/Table.tsx) |  |  |
| tabs | [TabsHorizontal](components/TabsHorizontal.tsx) | ✓ | No content panels |
| tag-input | [TagInput](components/TagInput.tsx), [Tag](components/Tag.tsx) | ✓ | `options` + `creatable`; per-tag `invalid`; wraps, scrolls at 100px (no "+N" collapse, no drag-reorder) |
| text-area | [TextArea](components/TextArea.tsx) | ✓ | Native vertical resize with Figma's handle overlaid |
| text-field | [TextField](components/TextField.tsx) | ✓ |  |
| time-picker | [TimePicker](components/TimePicker.tsx) | ✓ | `"HH:mm"` string value (no `Date`); 12h/24h, seconds, steps, `min`/`max`; no `tz` (a time-of-day string has no zone) |
| tooltip | [Tooltip](components/Tooltip.tsx) | ✓ | Wraps its trigger; hover/focus, flips to fit; `arrow={false}` is Figma's "None"; no show-on-overflow-only mode |
| zero-error-state | [ZeroErrorState](components/ZeroErrorState.tsx) | ✓ | Layout derived from `illustration`/`actions` (no `type` prop); 12 built-in illustrations by name or your own node; no background of its own; CDS's 4 icon names replaced by Figma's 12 |

Bridge-only (no CDS equivalent, built from Figma; Container is Code Connect ✓): Container, GlobalHeader, GlobalFooter, SystemBadge, DefaultCmPageTemplate.

## Planned

| Group | CDS component | Status |
|---|---|---|
| Date and time | date-field | Not started |
| Date and time | date-range | Not started |
| Date and time | date-range-field | Not started |

## Partial / internal

| CDS component | Current state |
|---|---|
| loading-spinner | Only `SpinnerIcon`, no standalone component |
| menu | Only the table `actionMenu` cell type |
| popover | Internal-only ([components/internal/Popover.tsx](components/internal/Popover.tsx)) |

## Open items

- **Topbar** — Figma-only (not in CDS); roadmap item 3b in GUIDELINES.md, Figma node still unidentified.
- Several planned items (the date components) depend on each other — e.g. date-picker builds on calendar and date-field — so build order matters.
