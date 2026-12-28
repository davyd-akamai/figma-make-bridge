# Component overview

Read this file before using any component. Then read the file for that component.

## Components

| Component | Use for | File |
|---|---|---|
| GlobalHeader | Top product bar: logo, search, create, account | components/global-header.md |
| GlobalFooter | Bottom bar: links and copyright | components/global-footer.md |
| SideNavigation | Left product navigation rail | components/side-navigation.md |
| DefaultCmPageTemplate | Page shell: header + rail + footer around content | composition/page-shell.md |
| Badge | Status or category label | components/badge.md |
| SystemBadge | Fixed NEW/BETA marker next to a nav label | components/system-badge.md |
| Button | Every button and action | components/button.md |
| Container | Bordered surface that groups content | components/container.md |
| ContentPanel | Titled, collapsible section with header actions and a body | components/content-panel.md |
| Checkbox | On/off choice, select-all | components/checkbox.md |
| Switch | Immediate on/off setting toggle | components/switch.md |
| RadioButton | One choice from a group | components/radio-button.md |
| TextField | Single-line text input | components/text-field.md |
| TextArea | Multi-line text input with vertical resize | components/text-area.md |
| NumericSpinner | Single-number input with up/down chevrons, min/max/step | components/numeric-spinner.md |
| Select | Single-select dropdown | components/select.md |
| DatePicker | Calendar icon button that opens a single-date calendar panel | components/date-picker.md |
| TimePicker | Time-of-day field with a clock list; type or pick | components/time-picker.md |
| Calendar | Always-visible calendar panel: single date, date range or month range; optional presets list, time row (start/end time, time zone) and Cancel/Apply | components/calendar.md |
| TagInput | Multi-value entry as removable tags, optional suggestions | components/tag-input.md |
| Tag | Removable pill chip, also the "+N" overflow chip | components/tag.md |
| Search | Search box with optional suggestions | components/search.md |
| Breadcrumbs | Location trail with optional inline rename of the current page | components/breadcrumbs.md |
| TabsHorizontal | Tab headers (no panels) | components/tabs-horizontal.md |
| Table | Data table with sort, select, expand | components/table.md |
| Pagination | Page-size picker, range and prev/next; the last row of a Table (via its `pagination` prop) or under a list; selection bar for lists | components/pagination.md |
| ProgressBar | Measurable task progress line with optional title, status text, description and link | components/progress-bar.md |
| Drawer | Right-hand slide-in panel | components/drawer.md |
| Modal | Centered confirmation/dialog box | components/modal.md |
| NotificationBanner | Inline status message with optional action and dismiss | components/notification-banner.md |
| Toast | Floating bottom-right notification, auto-dismisses after 5s | components/toast.md |
| Tooltip | Short hover/focus label on a control | components/tooltip.md |
| ZeroErrorState | Empty-area or error message with optional illustration, text and buttons | components/zero-error-state.md |

Icons: foundations/icons.md.

## Which component for which job

- Full screen -> `DefaultCmPageTemplate`.
- Group related content on a page -> `Container`, stacked vertically.
- A titled section that can collapse, with header icon actions -> `ContentPanel`.
- Any clickable action -> `Button`.
- Status or category label -> `Badge`.
- NEW/BETA next to a nav label -> `SystemBadge` (set via `SideNavPage.badge`).
- Free text input -> `TextField`; multi-line text -> `TextArea`.
- Search-style input -> `Search`.
- A small bounded or stepped number (count, port, quantity) -> `NumericSpinner`.
- Pick one value from a list -> `Select`.
- A time of day (start time, schedule, window) -> `TimePicker`.
- A date, a date range or a month range shown as a calendar -> `Calendar`. There is no date input field that opens it yet.
- Enter several short values (keywords, emails, labels) -> `TagInput`. A lone removable chip -> `Tag`.
- Pick one option from a visible group -> `RadioButton`.
- A setting that applies immediately when flipped -> `Switch`.
- Multi-pick or a form-submitted yes/no -> `Checkbox`.
- Show where the user is in a hierarchy -> `Breadcrumbs`.
- Switch between views -> `TabsHorizontal` + your own content.
- Rows of data -> `Table`.
- Paging through a large `Table` -> `Pagination` passed to the table's `pagination` prop (never a separate element below it). Paging a list -> `Pagination variant="list"`.
- Edit or detail panel -> `Drawer`.
- Short confirmation or blocking question -> `Modal`.
- Inline status message inside a page (info, warning, success, error) -> `NotificationBanner`.
- Brief floating feedback after an action (auto-dismisses) -> `Toast`.
- How far along a measurable task is (deploy, upload, job) -> `ProgressBar`. There is no spinner or indeterminate bar.
- Short label or hint on hover/focus of a control (icon-only buttons, info icons) -> `Tooltip`.
- An empty list, no search results, a load failure or no access, for a whole area -> `ZeroErrorState`.

## Components that do NOT exist yet

Never invent these. If you are tempted to, say so in the reply before building custom UI, then follow the token order in Guidelines.md.

| Missing | Also forbidden as a name or import |
|---|---|
| Popover (public) | `Popover` as a public component. For hover/focus hints use `Tooltip` |
| Master switch (select-all switch) | `MasterSwitch` |
| Dropdown (multi-select, grouped) | `Dropdown`, `DropdownMenu`, `MultiSelect`, `Combobox` |
| Toast stack / queue / `toast.open()` service | `ToastContainer`, `ToastProvider`, `useToast`, `Snackbar` |
| Topbar | `Topbar` |
| Pagination | `Pagination`, `Pager` |
| Menu button | `MenuButton`. Not available. Use `Button` plus custom UI and announce it. |

Also not available: a mobile navigation drawer, tab content panels, a table toolbar.

## Rules for all components

- Do not invent variants, props or states. No extra `variant` values, no new props, no `theme`.
- Do not hand-build what a library component already does: buttons, inputs, selects, tabs, tables, drawers, badges, headers, footers.
- Never pass raw colors, or `style`/`className` color overrides, to a library component. Customization is never a prop.
- `infoIcon` on form fields shows a `Tooltip` with `infoText` on hover or keyboard focus. Always pass `infoText`.
- Form field width: `TextField`, `TextArea`, `NumericSpinner`, `Select`, `TagInput` and `Search` fill 100% of their wrapper. Size the wrapper. Do not let them stretch edge-to-edge.
  - `TimePicker` is the exception: it is a compact field, 160px wide by default (min 140px, max 200px), and sizes itself. Do not wrap it in a wider box to stretch it.
  - About 400px for a normal single-line field (name, label, short free text).
  - About 160-200px for something short (number, port, short code).
  - Full width only when the content is long (URL, long description).
  - Apply this to every field a prototype builds.
