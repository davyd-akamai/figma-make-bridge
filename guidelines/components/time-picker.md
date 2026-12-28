# TimePicker

Time-of-day field with a clock list. The user types a time or picks one from the list.

## When to use / when not to use

- Use to pick a time of day: start time, schedule, maintenance window, cut-off.
- Do NOT use it for a date or a date range. Use `Calendar` (components/calendar.md) to pick dates; for a date range with times use its `showTime` option instead of composing pickers yourself. For a calendar icon button that opens a single-date calendar, use `DatePicker` (components/date-picker.md). There is no date input field yet. Do not fake one with `TextField` or `Select`.
- For a duration or a plain count (minutes, hours), use `NumericSpinner` (components/numeric-spinner.md).
- For a short fixed list of named options ("Morning", "Evening"), use `Select` (components/select.md).

## Import

```tsx
import { TimePicker, type TimePickerProps, type TimePickerFormat, type TimePickerLabelPosition } from "figma-make-bridge";
```

## Props

| Prop | Type | Default | Allowed values |
|---|---|---|---|
| `value` | `string \| null` | unset (uncontrolled) | 24-hour `"HH:mm"`, or `"HH:mm:ss"` with `seconds`. `null` = empty |
| `defaultValue` | `string \| null` | `null` | same as `value` |
| `onChange` | `(value: string \| null) => void` | none | Fires only for a valid time, or `null` when emptied |
| `onInvalidInput` | `(text: string) => void` | none | Typed text that is not a valid time or is outside `min`/`max` |
| `format` | `TimePickerFormat` | `"12h"` | `"12h"`, `"24h"` |
| `seconds` | `boolean` | `false` | |
| `hourStep` | `number` | `1` | Hour increment of the list |
| `minuteStep` | `number` | `15` | Minute increment of the list |
| `min` / `max` | `string` | none | 24-hour `"HH:mm"` or `"HH:mm:ss"` |
| `placeholder` | `string` | `"hh:mm"` (follows `format`/`seconds`) | |
| `label` | `string` | none | |
| `labelPosition` | `TimePickerLabelPosition` | `"top"` | `"top"`, `"left"` |
| `helperText` | `string` | none | |
| `errorText` | `string` | none | |
| `infoIcon` / `infoText` / `onInfoIconClick` | `boolean` / `string` / `() => void` | `false` / none / none | |
| `disabled` / `readOnly` / `required` | `boolean` | `false` | |
| `id` | `string` | generated | |
| `fullWidth` | `boolean` | `false` | Fill the parent's width instead of the default 160px (min 140, max 200) |
| `className` | `string` | none | |
| `aria-label` | `string` | none | |

## Valid values

- `value`, `defaultValue`, `min`, `max`: 24-hour strings only, always two-digit hours, for example `"08:15"` or `"20:15"`. Never `"8:15 AM"`, never a `Date`.
- `format`: `"12h"`, `"24h"`. It changes how the time is shown and typed, not the `value` string.
- `labelPosition`: `"top"`, `"left"`.
- Invalid or non-existent: `tz`, `timezone`, `date`, `Date` values, `variant`, `size`, `step`, `noMeridian`, `hour12`, `clearable`.

## Correct

```tsx
const [start, setStart] = useState<string | null>("08:15");

<TimePicker label="Start time" value={start} onChange={setStart} />
```

```tsx
<TimePicker label="Business hours start" format="24h" min="09:00" max="17:30" minuteStep={30} />
```

## Incorrect

```tsx
<TimePicker value={new Date()} onChange={(e) => setTime(e.target.value)} />
<TimePicker value="8:15 AM" />
<TimePicker hour12 timezone="Europe/Berlin" />
```

## Known footguns

- **The value is a 24-hour string whatever the display.** With `format="12h"` the field shows `"08:15 PM"` but `value` and `onChange` use `"20:15"`. Convert nothing yourself.
- **`onChange` is not called for bad input.** Typed text that is invalid, or outside `min`/`max`, turns the field red and is kept until corrected, but `value` keeps its last good time. Use `onInvalidInput` to react. The red state has no message of its own: pass `errorText` if the user needs to read why.
- **There is no timezone.** The value is a time of day with no date or zone. Do not pass `tz`. If a prototype needs zones, show the zone as plain text next to the field.
- **Typing follows the display format.** 12-hour needs AM or PM (`9:45 pm` works); 24-hour is `HH:mm`. With `seconds`, add `:ss`.
- **`seconds` only affects the typed value.** The list still offers whole minutes (every `minuteStep`).
- **`min`/`max` hide list entries outside the range** and flag typed times outside it. Pass both in 24-hour form.
- **There is no clear button.** Emptying the text clears the value and calls `onChange(null)`.
- `label`, `labelPosition`, `helperText`, `errorText`, `infoIcon` (with `infoText`, shown as a `Tooltip`), `disabled`, `readOnly` follow the same rules as `TextField` (components/text-field.md). Omit `label` for an unlabeled field and pass `aria-label`.
- `readOnly` shows the time as plain text, with no border and no clock.
- Keyboard (ArrowUp/ArrowDown, Home/End, Enter, Escape) is built in. Nothing to wire.
- **Width is fixed by the component**: 160px, shrinking to 140px and growing to 200px. It is not 100% of its wrapper like `TextField`. Do not try to stretch it.
