# DatePicker

A 24px calendar icon button that opens a `Calendar` in a floating panel below it. It is a trigger, not a field: it shows no date text and has no input.

## When to use / when not to use

- Use as the calendar button next to a date label, a table-toolbar filter or a compact "pick a date" control.
- Show the picked date yourself, next to the icon, from `value` / `onChange`. The icon only turns blue once a date is set.
- Do NOT use it for a date range. Use `Calendar` with `selection="range"` (components/calendar.md), inline or in your own popover.
- Do NOT use it for a time alone. Use `TimePicker` (components/time-picker.md).
- There is no date input field yet. Do not fake one with `TextField`.

## Import

```tsx
import { DatePicker, type DatePickerProps } from "figma-make-bridge";
```

## Props

| Prop | Type | Default | Allowed values |
|---|---|---|---|
| `value` | `string \| null` | unset (uncontrolled) | `"YYYY-MM-DD"`. `null` = nothing picked |
| `defaultValue` | `string \| null` | `null` | same as `value` |
| `onChange` | `(value: string \| null) => void` | none | Fires on every pick, or on Apply when `showActions` is set |
| `open` / `defaultOpen` | `boolean` | unset / `false` | Controls the panel |
| `onOpenChange` | `(open: boolean) => void` | none | |
| `disabled` | `boolean` | `false` | Grey icon, cannot open |
| `min` / `max` | `string` | none | `"YYYY-MM-DD"` |
| `isDisabled` | `(date: string) => boolean` | none | Return `true` to disable a day |
| `defaultMonth` | `string` | month of the value, else this month | `"YYYY-MM"` |
| `showTime` | `boolean` | `false` | Adds the time row under the calendar |
| `timeFormat` | `"12h" \| "24h"` | `"12h"` | Needs `showTime` |
| `timeZones` | `string[]` | none | Time zone select; needs `showTime` |
| `showActions` | `boolean` | `false` | Adds Cancel / Apply; the pick is only committed on Apply |
| `onApply` | `(payload: CalendarApplyPayload) => void` | none | `payload.start` is the date; includes `startTime` and `timeZone` |
| `onCancel` | `() => void` | none | |
| `aria-label` | `string` | `"Choose date"` | Name of the icon button |
| `className` | `string` | none | |

## Valid values

- Dates are ISO strings only (`"2026-12-12"`). Never a `Date`, never `"12/12/2026"`.
- Single date only. Invalid or non-existent: `selection`, `range`, `format`, `placeholder`, `label`, `size`, `variant`, `clearable`, `placement`.

## Behavior

- Clicking the icon toggles the panel. The panel opens right-aligned under the icon. It switches to left-aligned when the icon is too close to the left edge of the screen, and opens above the icon when there is no room below.
- Picking a date does NOT close the panel. Esc, a click outside or the icon closes it. With `showActions`, Apply commits and closes; Cancel, Esc and an outside click discard the pick.
- Icon color follows state: default, hover, filled (a value is set), focus or open, disabled.

## Correct

```tsx
const [date, setDate] = useState<string | null>(null);
<div className="flex items-center gap-2">
  <span>{date ?? "No date"}</span>
  <DatePicker value={date} onChange={setDate} />
</div>

<DatePicker showTime showActions timeZones={["UTC", "Europe/Warsaw"]} onApply={(p) => save(p.start, p.startTime)} />
```

## Known footguns

- Without `showActions` the panel stays open after a pick. That is intended; do not close it yourself in `onChange`.
- With `showActions`, `onChange` fires only on Apply, so do not read the pick from it before then.
- The panel is positioned `fixed` against the icon. Give a demo enough height around it, otherwise it overlaps nearby content.
