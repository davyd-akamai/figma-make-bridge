# Calendar

Always-visible calendar panel for picking one date, a date range, or a month range. Optional presets list on the left, optional time row (start/end time, time zone) and Cancel/Apply footer.

## When to use / when not to use

- Use to let the user pick a date, a date range (start and end), or a range of months, shown as a calendar.
- Do NOT use it as a form field. There is no date field or date picker that opens a calendar from an input yet. Say so in the reply. Do not fake one with `TextField`, `Select` or `Popover`. To use a calendar in a popup, render `Calendar` inside a container you position yourself.
- For a time of day use `TimePicker` (components/time-picker.md). `Calendar` picks dates only.
- Need a date range with times, a time zone and Cancel/Apply (the usual "pick a time window" popup content)? Use `showTime`, `timeZones` and `showActions` on `Calendar`. Do not rebuild that row with your own `TimePicker`/`Select`/`Button`.

## Import

```tsx
import {
  Calendar,
  DEFAULT_CALENDAR_PRESETS,
  type CalendarProps,
  type CalendarSelection,
  type CalendarView,
  type CalendarValue,
  type CalendarRange,
  type CalendarPreset,
  type CalendarApplyPayload,
} from "figma-make-bridge";
```

## Props

| Prop | Type | Default | Allowed values |
|---|---|---|---|
| `selection` | `CalendarSelection` | `"single"` | `"single"`, `"range"` |
| `view` | `CalendarView` | `"day"` | `"day"`, `"month"` |
| `months` | `1 \| 2` | `2` for `selection="range"`, otherwise `1` | Months (day view) or years (month view) shown side by side |
| `value` | `CalendarValue` | unset (uncontrolled) | `string` for single, `CalendarRange` for range, `null` = nothing selected |
| `defaultValue` | `CalendarValue` | `null` | same as `value` |
| `onChange` | `(value: CalendarValue) => void` | none | Range mode reports `{ start, end: null }` after the first click, the full range after the second |
| `month` | `string` | unset (uncontrolled) | First displayed month, `"YYYY-MM"` |
| `defaultMonth` | `string` | month of the selection, else the current month | `"YYYY-MM"` |
| `onMonthChange` | `(month: string) => void` | none | `"YYYY-MM"` |
| `min` / `max` | `string` | none | `"YYYY-MM-DD"` or `"YYYY-MM"` |
| `isDisabled` | `(date: string) => boolean` | none | Return `true` to disable a cell. Gets `"YYYY-MM-DD"` (day view) or `"YYYY-MM"` (month view) |
| `presets` | `CalendarPreset[]` | none (no list) | `{ id: string; label: string; value?: CalendarValue }` |
| `presetsTitle` | `string` | `"Presets"` | |
| `activePresetId` | `string \| null` | unset (uncontrolled) | |
| `onPresetSelect` | `(preset: CalendarPreset) => void` | none | |
| `showTime` | `boolean` | `false` | Adds Start time + End time pickers (range) or one "Time" picker (single) under the grid |
| `startTime` / `endTime` | `string \| null` | unset (uncontrolled) | 24h `"HH:mm"`, e.g. `"16:45"`. `endTime` is range only |
| `defaultStartTime` / `defaultEndTime` | `string \| null` | `null` | same format |
| `onStartTimeChange` / `onEndTimeChange` | `(time: string \| null) => void` | none | |
| `timeFormat` | `"12h" \| "24h"` | `"12h"` | How the pickers display times. Values are always 24h |
| `timeZones` | `string[]` | none (no select) | Options of the "Time zone" select, e.g. `["UTC", "Europe/Warsaw"]`. Needs `showTime` |
| `timeZone` / `defaultTimeZone` | `string \| null` | `null` | One of `timeZones` |
| `onTimeZoneChange` | `(timeZone: string \| null) => void` | none | |
| `showActions` | `boolean` | `false` | Adds the Cancel / Apply footer |
| `onApply` | `(payload: CalendarApplyPayload) => void` | none | Payload is `{ start, end, startTime, endTime, timeZone }`; `end` is `null` for single; time fields are `null` when `showTime` is off |
| `onCancel` | `() => void` | none | Does not revert the selection; do that yourself if you need to |
| `aria-label` | `string` | `"Calendar"` | |
| `className` | `string` | none | |

`CalendarApplyPayload` is `{ start: string | null; end: string | null; startTime: string | null; endTime: string | null; timeZone: string | null }`. `CalendarRange` is `{ start: string | null; end: string | null }`. `DEFAULT_CALENDAR_PRESETS` is the standard label set (Last hour, Last day, Last 7 days, Last 30 days, Last 60 days, Last 90 days) with no dates.

## Valid values

- Dates are zone-less strings: `"2022-12-12"` (day view) or `"2022-08"` (month view). Never a `Date`, never a timestamp, never `"12/12/2022"`.
- `selection`: `"single"`, `"range"`. Single takes a `string`, range takes `{ start, end }`.
- `view`: `"day"`, `"month"`. In month view the value strings are `"YYYY-MM"`.
- `months`: `1` or `2` only.
- `startTime`/`endTime`: 24h `"HH:mm"` strings, never `"4:45 PM"` and never a `Date`.
- Invalid or non-existent: `mode`, `type`, `size`, `numberOfMonths`, `locale`, `tz`, `timezone`, `minDate`, `maxDate`, `disabledDates`, `onSelect`, `onDateChange`, `showTime`, `onApply`, `onCancel`, `variant`.

## Correct

```tsx
const [day, setDay] = useState<CalendarValue>("2022-12-12");

<Calendar value={day} onChange={setDay} />
```

```tsx
const [range, setRange] = useState<CalendarValue>({ start: "2022-12-29", end: "2023-01-04" });

<Calendar selection="range" value={range} onChange={setRange} min="2022-01-01" />
```

```tsx
<Calendar selection="range" view="month" defaultValue={{ start: "2022-08", end: "2022-11" }} />
```

```tsx
<Calendar
  selection="range"
  presets={presets}
  showTime
  defaultStartTime="08:15"
  defaultEndTime="16:45"
  timeZones={["UTC", "Europe/Warsaw", "America/New_York"]}
  defaultTimeZone="Europe/Warsaw"
  showActions
  onApply={({ start, end, startTime, endTime, timeZone }) => save(start, end, startTime, endTime, timeZone)}
  onCancel={close}
/>
```

```tsx
const presets = DEFAULT_CALENDAR_PRESETS.map((p) =>
  p.id === "last-7-days" ? { ...p, value: { start: "2023-01-01", end: "2023-01-07" } } : p,
);

<Calendar selection="range" presets={presets} onPresetSelect={(p) => console.log(p.id)} />
```

## Incorrect

```tsx
<Calendar value={new Date()} onChange={(e) => setDate(e.target.value)} />
<Calendar selection="range" value="2022-12-05" />
<Calendar mode="range" numberOfMonths={2} locale="de" />
<Calendar showTime startTime={new Date()} />
<Calendar showActions onApply={(date) => save(date)} />
<Calendar timeZones={zones} />  {/* has no effect without showTime */}
```

## Known footguns

- **It is a panel, not a field.** It has no trigger, no popup and no text input. It renders where you place it, hugs its own width (264px for one month, 512px for two) and does not stretch. Do not wrap it in a wider box to fill it.
- **The value type follows `selection`.** Single is a `string`, range is a `{ start, end }` object. Passing the wrong shape selects nothing.
- **Range selection is two clicks.** After the first click the value is `{ start, end: null }` and moving the pointer previews the range. A click before the start swaps the two. A third click starts a new range. `onChange` fires on every click, so treat `end === null` as "incomplete".
- **Presets with no `value` only fire `onPresetSelect`.** The default presets carry no dates, so supply `value`s (or read the callback). Picking a date by hand clears the active preset. Presets do not change the visible month unless they have a `value`.
- **Month and year labels open pickers.** In day view the month name and the year each open a small popup (click to choose a month or a year). In month view only the year does. The previous/next chevrons move one month (one year in month view). Nothing to wire.
- **With two panels, only the outer chevrons show.** The left panel has the previous chevron, the right panel the next one. Picking a month or year in a panel makes that panel show it and the other follows.
- **`min`, `max` and `isDisabled` grey out cells and block them.** They do not clip a range: a range can still span a disabled day. The chevrons stop at `min`/`max`.
- **There is no keyboard grid and no "today" highlight.** Every day is a plain tabbable button. There is no arrow-key navigation, no `PageUp`/`PageDown` and no marker on the current day.
- **The calendar itself has no time zone and no locale.** Dates are zone-less strings; the time zone select only reports a name, it never shifts any date. Weekdays and months are English, weeks start on Sunday.
- **Apply is disabled until the selection is complete** (a date for single, both ends for range), so `onApply` never gets `end: null` in range mode. `onApply` is the commit point: `onChange` and the time callbacks fire as the user edits, before Apply.
- **The time row and footer make the panel wider and taller** (678×436 with presets and two months). The time zone select takes the remaining width of the row; without `timeZones` there is no select.
- **Time pickers show 12h by default** but give you 24h values. Set `timeFormat="24h"` to display 24h.
- The year picker lists two years ahead of the current year back 100 years, widened to include the shown year and trimmed by `min`/`max`.
