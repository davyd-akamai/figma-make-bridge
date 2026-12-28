// Figma: Calendars, node 161:12843 — https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=161-12843
// Four static swatches: Single day 161:12841 (one 248px month, 264px wide), Days range 161:12842 (two months side by
// side, 512px of grid), Month range 161:12840 (two 220px year grids of Jan-Dec) and With presets 161:12839 (a 134px
// presets list beside a Days range, plus its Start/End time pickers, Time zone select (a row under the grid, 58px tall,
// 16px below it) and a 66px Cancel/Apply footer behind a full-width border). The time row and footer are opt-in
// (`showTime`, `timeZones`, `showActions`) and are composed here from TimePicker / Select / Button, because the variant
// is used as-is in the apps. Cells: `.day-month` 161:12556 (Day and Month types ×
// Default/Hover/Empty/Range start/Range end/Selected/Range middle/Range mid start/Range mid end). Presets rows:
// `.period` 161:12369 (Default/Hover/Active). Month and year pickers: "Month and year selectors" 167:6338 (arrow bubbles
// anchored under the dotted header labels; the only prototype interaction is the hover state on the month cells).
// Behaviour (range picking, min/max, navigation) follows CDS's `cds-calendar` (Lit source, reference only), without its
// keyboard grid, `tz` or today marker — see the guideline file.
//
// State collapse, same precedent as TextField/Select: Hover is a plain `:hover`; the only React state is the selection,
// the displayed month, the hovered cell (range preview) and which header picker is open.
// "Range mid start" / "Range mid end" are the band's rounded ends at a row edge (first/last column, 1st/last day of
// the month), not separate states; they fall out of the same `roundLeft`/`roundRight` computation as Range start/end.
//
// Responsive rule (AGENTS.md): every size here is fixed (panels are 248px / 220px) and no class pairs a base utility
// with a tablet:/desktop: one, so no `fmb-*` layout class is needed.

import { useCallback, useLayoutEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Button from "./Button";
import Select from "./Select";
import TimePicker, { type TimePickerFormat } from "./TimePicker";
import { ChevronLeftIcon, ChevronRightIcon, PopoverArrowIcon } from "./icons";
import Popover from "./internal/Popover";
import {
  MONTHS_LONG,
  MONTHS_SHORT,
  WEEKDAYS_SHORT,
  addMonths,
  buildMonthRows,
  dayKey,
  daysInMonth,
  monthKey,
  parseDate,
  todayParts,
  toIsoDay,
  toIsoMonth,
  type ParsedDate,
  type YearMonth,
} from "./internal/calendar-date";

export type CalendarSelection = "single" | "range";
export type CalendarView = "day" | "month";

/** A date range. `end` is `null` while the user has picked the start and is choosing the end. */
export interface CalendarRange {
  start: string | null;
  end: string | null;
}

/** `string` for `selection="single"`, `CalendarRange` for `selection="range"`. Dates are "YYYY-MM-DD" ("YYYY-MM" in the month view). */
export type CalendarValue = string | CalendarRange | null;

export interface CalendarPreset {
  id: string;
  label: string;
  /** Applied as the selection when the preset is clicked (a range for `selection="range"`). Omit to only fire `onPresetSelect`. */
  value?: CalendarValue;
}

/** What `onApply` receives. For `selection="single"`, `start` is the date and `end` is `null`. */
export interface CalendarApplyPayload {
  start: string | null;
  end: string | null;
  /** "HH:mm" (24h), or `null` when empty / `showTime` is off. */
  startTime: string | null;
  endTime: string | null;
  timeZone: string | null;
}

/** Figma's preset labels; they carry no dates, so pass your own `value`s (or react in `onPresetSelect`). */
export const DEFAULT_CALENDAR_PRESETS: CalendarPreset[] = [
  { id: "last-hour", label: "Last hour" },
  { id: "last-day", label: "Last day" },
  { id: "last-7-days", label: "Last 7 days" },
  { id: "last-30-days", label: "Last 30 days" },
  { id: "last-60-days", label: "Last 60 days" },
  { id: "last-90-days", label: "Last 90 days" },
];

export interface CalendarProps {
  /** "single" picks one date, "range" picks a start and an end. Default "single". */
  selection?: CalendarSelection;
  /** "day" shows month grids, "month" shows year grids of Jan-Dec. Default "day". */
  view?: CalendarView;
  /** How many months (day view) or years (month view) sit side by side. Default 2 for `selection="range"`, otherwise 1. */
  months?: 1 | 2;
  /** Controlled selection. `string` for single, `CalendarRange` for range; `null` = nothing selected. */
  value?: CalendarValue;
  defaultValue?: CalendarValue;
  /** Fires on every pick. In range mode the first click reports `{ start, end: null }`, the second the full range. */
  onChange?: (value: CalendarValue) => void;
  /** Controlled first displayed month, "YYYY-MM" (the year is what counts in the month view). */
  month?: string;
  /** Initial first displayed month. Default: the month of the selection, else the current month. */
  defaultMonth?: string;
  onMonthChange?: (month: string) => void;
  /** Earliest selectable date/month ("YYYY-MM-DD" or "YYYY-MM"). Earlier cells are greyed out and can't be picked. */
  min?: string;
  /** Latest selectable date/month. */
  max?: string;
  /** Extra per-cell rule: return `true` to disable a cell. Receives "YYYY-MM-DD" (day view) or "YYYY-MM" (month view). */
  isDisabled?: (date: string) => boolean;
  /** Presets list shown to the left of the calendar (Figma's "With presets"). Omit for no list. */
  presets?: CalendarPreset[];
  /** Heading above the presets. Default "Presets". */
  presetsTitle?: string;
  /** Controlled active preset id. Picking a date by hand clears the active preset. */
  activePresetId?: string | null;
  onPresetSelect?: (preset: CalendarPreset) => void;
  /** Adds the time row under the calendar: Start time + End time pickers for `selection="range"`, a single "Time" picker for `"single"`. */
  showTime?: boolean;
  /** Start time ("HH:mm", 24h). Controlled; `null` = empty. */
  startTime?: string | null;
  defaultStartTime?: string | null;
  onStartTimeChange?: (time: string | null) => void;
  /** End time ("HH:mm", 24h). Range only. */
  endTime?: string | null;
  defaultEndTime?: string | null;
  onEndTimeChange?: (time: string | null) => void;
  /** Display format of the time pickers. Default "12h"; values are always 24h "HH:mm". */
  timeFormat?: TimePickerFormat;
  /** Options of the "Time zone" select in the time row, e.g. `["UTC", "Europe/Warsaw"]`. Omit for no select. Needs `showTime`. */
  timeZones?: string[];
  /** Selected time zone (one of `timeZones`). Controlled; `null` = none. */
  timeZone?: string | null;
  defaultTimeZone?: string | null;
  onTimeZoneChange?: (timeZone: string | null) => void;
  /** Adds the Cancel / Apply footer. */
  showActions?: boolean;
  /** Apply is disabled until a date (single) or a complete range (range) is picked. */
  onApply?: (payload: CalendarApplyPayload) => void;
  /** Fires on Cancel. The component does not revert the pending selection. */
  onCancel?: () => void;
  /** Accessible name of the calendar group. */
  "aria-label"?: string;
  className?: string;
}

const FOCUS_RING = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--alias-interaction-border-focus,#0174BC)]";

// --- selection helpers -------------------------------------------------------------------------------------------

interface Selection {
  start: ParsedDate | null;
  end: ParsedDate | null;
}

function toSelection(value: CalendarValue | undefined, selection: CalendarSelection): Selection {
  if (selection === "single") return { start: typeof value === "string" ? parseDate(value) : null, end: null };
  if (value && typeof value === "object") return { start: parseDate(value.start), end: parseDate(value.end) };
  return { start: null, end: null };
}

const keyOf = (p: ParsedDate, view: CalendarView) => (view === "day" ? dayKey(p.y, p.m, p.d ?? 1) : monthKey(p.y, p.m));

// --- cell --------------------------------------------------------------------------------------------------------

interface CellProps {
  kind: CalendarView;
  label: string;
  ariaLabel: string;
  selected: boolean;
  fill: boolean;
  roundLeft: boolean;
  roundRight: boolean;
  disabled: boolean;
  onSelect: () => void;
  onHover?: () => void;
}

// One `.day-month` swatch (161:12556). Outer = the full cell (32px square for a day, a 32px-tall flex item for a
// month); the blue pill is the inner "container". The range band is the outer cell's own background.
function Cell({ kind, label, ariaLabel, selected, fill, roundLeft, roundRight, disabled, onSelect, onHover }: CellProps) {
  const size = kind === "day" ? "w-[32px] shrink-0" : "min-w-0 flex-1";
  const shape = fill
    ? `${roundLeft ? "rounded-l-[24px]" : ""} ${roundRight ? "rounded-r-[24px]" : ""}`
    : "rounded-[24px]";
  const background = fill
    ? "bg-[var(--component-calendar-daterange-background-default,#EDF8FF)]"
    : selected || disabled
      ? ""
      : "hover:bg-[var(--component-calendar-hoveritem-background,#EDF8FF)]";
  const cursor = disabled ? "cursor-not-allowed" : "cursor-pointer";
  const inner = selected
    ? "bg-[var(--component-calendar-selecteditem-background-default,#0174BC)] text-[color:var(--component-calendar-selecteditem-text,#FFFFFF)] type-label-bold-s"
    : disabled
      ? "text-[color:var(--component-calendar-text-disabled,#A3A3AB)] type-label-regular-s"
      : fill
        ? "text-[color:var(--component-calendar-hoveritem-text,#343438)] type-label-regular-s"
        : "text-[color:var(--component-calendar-text-default,#343438)] type-label-regular-s";
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={ariaLabel}
      aria-pressed={selected}
      onClick={onSelect}
      onMouseEnter={onHover}
      className={`relative flex h-[32px] items-center justify-center border-0 p-0 ${size} ${shape} ${background} ${cursor} ${FOCUS_RING}`}
    >
      <span className={`flex h-full min-w-0 flex-1 items-center justify-center rounded-[16px] ${inner}`}>{label}</span>
    </button>
  );
}

// --- header ------------------------------------------------------------------------------------------------------

function ChevronButton({ direction, hidden, disabled, onClick }: { direction: "prev" | "next"; hidden: boolean; disabled: boolean; onClick: () => void }) {
  const Icon = direction === "prev" ? ChevronLeftIcon : ChevronRightIcon;
  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous" : "Next"}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      disabled={disabled || hidden}
      onClick={onClick}
      className={`flex size-[20px] shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-[color:var(--component-calendar-icon,#3D3D42)] disabled:cursor-not-allowed disabled:text-[color:var(--component-calendar-text-disabled,#A3A3AB)] ${hidden ? "invisible" : ""} ${FOCUS_RING}`}
    >
      <Icon />
    </button>
  );
}

function HeaderLabel({ text, expanded, onClick }: { text: string; expanded: boolean; onClick: (e: MouseEvent<HTMLButtonElement>) => void }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-expanded={expanded}
      onClick={onClick}
      className={`flex cursor-pointer flex-col items-center gap-[2px] border-0 bg-transparent p-0 text-[color:var(--component-calendar-text-default,#343438)] type-label-bold-s ${FOCUS_RING}`}
    >
      <span className="whitespace-nowrap">{text}</span>
      <span aria-hidden="true" className="fmb-calendar-underline" />
    </button>
  );
}

// --- month / year pickers (167:6338) -------------------------------------------------------------------------------

// The bubble: a 9px arrow centered on the label it belongs to, sitting on a 1px bordered box. The arrow's filled body
// covers the box's top border where the two meet, as Figma's "Corner" does with two border segments.
function PickerBubble({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="mt-[3px] flex flex-col items-center">
      <PopoverArrowIcon
        className="relative z-[1] mb-[-1px] text-[color:var(--component-calendar-popover-border,#D6D6DD)]"
        fill="var(--component-calendar-popover-background, #FFFFFF)"
      />
      <div
        className={`box-border border border-solid border-[color:var(--component-calendar-popover-border,#D6D6DD)] bg-[var(--component-calendar-popover-background,#FFFFFF)] shadow-[var(--component-calendar-elevation-s,0px_2px_8px_0px_rgba(58,59,63,0.18))] ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

function MonthPicker({ selectedMonth, isMonthDisabled, onPick }: { selectedMonth: number; isMonthDisabled: (m: number) => boolean; onPick: (m: number) => void }) {
  return (
    <PickerBubble className="flex w-[234px] flex-col gap-[4px] p-[16px]">
      {[0, 1, 2, 3].map((row) => (
        <div key={row} className="flex h-[36px] items-center justify-center">
          {[0, 1, 2].map((col) => {
            const m = row * 3 + col + 1;
            return (
              <Cell
                key={m}
                kind="month"
                label={MONTHS_SHORT[m - 1]}
                ariaLabel={MONTHS_LONG[m - 1]}
                selected={m === selectedMonth}
                fill={false}
                roundLeft={false}
                roundRight={false}
                disabled={isMonthDisabled(m)}
                onSelect={() => onPick(m)}
              />
            );
          })}
        </div>
      ))}
    </PickerBubble>
  );
}

function YearPicker({ years, selectedYear, onPick }: { years: number[]; selectedYear: number; onPick: (y: number) => void }) {
  const listRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);
  // Open with the viewed year in the middle of the list (set on the list itself so the page never scrolls).
  useLayoutEffect(() => {
    const list = listRef.current;
    const row = selectedRef.current;
    if (list && row) list.scrollTop = row.offsetTop - list.clientHeight / 2 + row.clientHeight / 2;
  }, []);
  return (
    <PickerBubble className="w-[82px]">
      <div ref={listRef} className="fmb-calendar-year-scroll h-[267px] overflow-y-auto py-[10px]">
        {years.map((year) => {
          const selected = year === selectedYear;
          return (
            <button
              key={year}
              ref={selected ? selectedRef : undefined}
              type="button"
              aria-pressed={selected}
              onClick={() => onPick(year)}
              className={`mx-[8px] flex h-[28px] w-[calc(100%-16px)] cursor-pointer items-center rounded-[14px] border-0 px-[8px] text-left ${
                selected
                  ? "bg-[var(--component-calendar-selecteditem-background-default,#0174BC)] text-[color:var(--component-calendar-selecteditem-text,#FFFFFF)] type-label-bold-s"
                  : "bg-transparent text-[color:var(--component-calendar-text-default,#343438)] type-label-regular-s hover:bg-[var(--component-calendar-hoveritem-background,#EDF8FF)]"
              } ${FOCUS_RING}`}
            >
              {year}
            </button>
          );
        })}
      </div>
    </PickerBubble>
  );
}

interface OpenPicker {
  panel: number;
  kind: "month" | "year";
}

// --- component ---------------------------------------------------------------------------------------------------

export default function Calendar({
  selection = "single",
  view = "day",
  months,
  value,
  defaultValue = null,
  onChange,
  month,
  defaultMonth,
  onMonthChange,
  min,
  max,
  isDisabled,
  presets,
  presetsTitle = "Presets",
  activePresetId,
  onPresetSelect,
  showTime = false,
  startTime,
  defaultStartTime = null,
  onStartTimeChange,
  endTime,
  defaultEndTime = null,
  onEndTimeChange,
  timeFormat = "12h",
  timeZones,
  timeZone,
  defaultTimeZone = null,
  onTimeZoneChange,
  showActions = false,
  onApply,
  onCancel,
  "aria-label": ariaLabel,
  className = "",
}: CalendarProps) {
  const panelCount = months ?? (selection === "range" ? 2 : 1);

  const [internalValue, setInternalValue] = useState<CalendarValue>(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;
  const sel = toSelection(currentValue, selection);

  const [internalBase, setInternalBase] = useState<YearMonth>(() => {
    const seed = parseDate(month ?? defaultMonth) ?? toSelection(value !== undefined ? value : defaultValue, selection).start ?? todayParts();
    return { y: seed.y, m: seed.m };
  });
  const controlledBase = parseDate(month);
  const base: YearMonth = controlledBase ? { y: controlledBase.y, m: controlledBase.m } : internalBase;
  const setBase = useCallback(
    (next: YearMonth) => {
      setInternalBase(next);
      onMonthChange?.(toIsoMonth(next.y, next.m));
    },
    [onMonthChange],
  );

  const [internalPresetId, setInternalPresetId] = useState<string | null>(null);
  const currentPresetId = activePresetId !== undefined ? activePresetId : internalPresetId;

  const [internalStart, setInternalStart] = useState<string | null>(defaultStartTime);
  const [internalEnd, setInternalEnd] = useState<string | null>(defaultEndTime);
  const [internalZone, setInternalZone] = useState<string | null>(defaultTimeZone);
  const currentStartTime = startTime !== undefined ? startTime : internalStart;
  const currentEndTime = endTime !== undefined ? endTime : internalEnd;
  const currentZone = timeZone !== undefined ? timeZone : internalZone;

  const [hoverKey, setHoverKey] = useState<number | null>(null);
  const [picker, setPicker] = useState<OpenPicker | null>(null);
  const pickerAnchor = useRef<HTMLElement | null>(null);
  const closePicker = useCallback(() => setPicker(null), []);

  // --- bounds
  const minParsed = parseDate(min);
  const maxParsed = parseDate(max);
  const minDayKey = minParsed ? dayKey(minParsed.y, minParsed.m, minParsed.d ?? 1) : null;
  const maxDayKey = maxParsed ? dayKey(maxParsed.y, maxParsed.m, maxParsed.d ?? daysInMonth(maxParsed.y, maxParsed.m)) : null;
  const minMonthKey = minParsed ? monthKey(minParsed.y, minParsed.m) : null;
  const maxMonthKey = maxParsed ? monthKey(maxParsed.y, maxParsed.m) : null;

  const dayDisabled = (y: number, m: number, d: number) => {
    const key = dayKey(y, m, d);
    if (minDayKey !== null && key < minDayKey) return true;
    if (maxDayKey !== null && key > maxDayKey) return true;
    return isDisabled?.(toIsoDay(y, m, d)) ?? false;
  };
  const monthDisabled = (y: number, m: number) => {
    const key = monthKey(y, m);
    if (minMonthKey !== null && key < minMonthKey) return true;
    if (maxMonthKey !== null && key > maxMonthKey) return true;
    return isDisabled?.(toIsoMonth(y, m)) ?? false;
  };

  // --- selection
  const startKey = sel.start ? keyOf(sel.start, view) : null;
  const endKey = sel.end ? keyOf(sel.end, view) : null;
  // A consumer-supplied reversed range still paints as a band.
  const rangeFrom = startKey !== null && endKey !== null ? Math.min(startKey, endKey) : startKey;
  const rangeTo = startKey !== null && endKey !== null ? Math.max(startKey, endKey) : null;

  // Band to paint: the picked range, or a live preview from the picked start to the hovered cell.
  let bandFrom: number | null = null;
  let bandTo: number | null = null;
  if (selection === "range" && rangeFrom !== null) {
    if (rangeTo !== null) {
      bandFrom = rangeFrom;
      bandTo = rangeTo;
    } else if (hoverKey !== null) {
      bandFrom = Math.min(rangeFrom, hoverKey);
      bandTo = Math.max(rangeFrom, hoverKey);
    }
  }
  const hasBand = bandFrom !== null && bandTo !== null && bandFrom !== bandTo;

  function commit(next: CalendarValue) {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  }

  function pick(y: number, m: number, d: number) {
    setPicker(null);
    setHoverKey(null);
    setInternalPresetId(null);
    const iso = view === "day" ? toIsoDay(y, m, d) : toIsoMonth(y, m);
    if (selection === "single") {
      commit(iso);
      return;
    }
    const key = view === "day" ? dayKey(y, m, d) : monthKey(y, m);
    if (sel.start && !sel.end && startKey !== null) {
      commit(key >= startKey ? { start: toIsoOf(sel.start), end: iso } : { start: iso, end: toIsoOf(sel.start) });
    } else {
      commit({ start: iso, end: null });
    }
  }

  function toIsoOf(p: ParsedDate): string {
    return view === "day" ? toIsoDay(p.y, p.m, p.d ?? 1) : toIsoMonth(p.y, p.m);
  }

  function selectPreset(preset: CalendarPreset) {
    setInternalPresetId(preset.id);
    if (preset.value !== undefined) {
      commit(preset.value);
      const start = toSelection(preset.value, selection).start;
      if (start) setBase({ y: start.y, m: start.m });
    }
    onPresetSelect?.(preset);
  }

  // --- navigation
  const prevBase = view === "day" ? addMonths(base, -1) : { y: base.y - 1, m: base.m };
  const nextLastBase = view === "day" ? addMonths(base, panelCount) : { y: base.y + panelCount, m: base.m };
  const canPrev = view === "day" ? minMonthKey === null || monthKey(prevBase.y, prevBase.m) >= minMonthKey : minParsed === null || prevBase.y >= minParsed.y;
  const canNext = view === "day" ? maxMonthKey === null || monthKey(nextLastBase.y, nextLastBase.m) <= maxMonthKey : maxParsed === null || nextLastBase.y <= maxParsed.y;

  // The panel `index` shows this month (day view) or year (month view).
  const panelMonth = (index: number): YearMonth => (view === "day" ? addMonths(base, index) : { y: base.y + index, m: base.m });

  function openPicker(e: MouseEvent<HTMLButtonElement>, panel: number, kind: "month" | "year") {
    pickerAnchor.current = e.currentTarget;
    setPicker((current) => (current && current.panel === panel && current.kind === kind ? null : { panel, kind }));
  }

  // Years offered by the year picker: Figma lists them newest first; default span is two years ahead to 100 back.
  const minYear = minParsed?.y;
  const maxYear = maxParsed?.y;
  const years = useMemo(() => {
    const thisYear = todayParts().y;
    let top = maxYear ?? thisYear + 2;
    let bottom = minYear ?? thisYear - 100;
    top = Math.max(top, base.y + panelCount);
    bottom = Math.min(bottom, base.y);
    const list: number[] = [];
    for (let y = top; y >= bottom; y -= 1) list.push(y);
    return list;
  }, [maxYear, minYear, base.y, panelCount]);

  // --- render
  function renderHeader(index: number) {
    const ym = panelMonth(index);
    const first = index === 0;
    const last = index === panelCount - 1;
    return (
      <div className="flex h-[40px] w-full items-center justify-center gap-[8px] border-0 border-b border-solid border-[color:var(--component-calendar-border,#D6D6DD)] px-[22px] pb-[8px]">
        <ChevronButton direction="prev" hidden={!first} disabled={!canPrev} onClick={() => setBase(prevBase)} />
        <div className="flex min-w-0 flex-1 items-center justify-center gap-[8px]">
          {view === "day" ? (
            <HeaderLabel text={MONTHS_LONG[ym.m - 1]} expanded={picker?.panel === index && picker.kind === "month"} onClick={(e) => openPicker(e, index, "month")} />
          ) : null}
          <HeaderLabel text={String(ym.y)} expanded={picker?.panel === index && picker.kind === "year"} onClick={(e) => openPicker(e, index, "year")} />
        </div>
        <ChevronButton direction="next" hidden={!last} disabled={!canNext} onClick={() => setBase(view === "day" ? addMonths(base, 1) : { y: base.y + 1, m: base.m })} />
      </div>
    );
  }

  // Shared by day and month cells: derives every visual flag for one cell key.
  function cellFlags(key: number, col: number, lastCol: number, atMonthEdgeLeft: boolean, atMonthEdgeRight: boolean) {
    const selected = key === startKey || (selection === "range" && key === endKey);
    const inBand = hasBand && key >= (bandFrom as number) && key <= (bandTo as number);
    return {
      selected,
      fill: inBand,
      roundLeft: inBand && (key === bandFrom || col === 0 || atMonthEdgeLeft),
      roundRight: inBand && (key === bandTo || col === lastCol || atMonthEdgeRight),
    };
  }

  function renderDayPanel(index: number) {
    const { y, m } = panelMonth(index);
    const rows = buildMonthRows(y, m);
    const total = daysInMonth(y, m);
    return (
      <div key={index} className="flex w-[248px] shrink-0 flex-col items-start" onMouseLeave={() => setHoverKey(null)}>
        {renderHeader(index)}
        <div className="flex h-[36px] w-full items-center justify-center px-[8px]">
          {WEEKDAYS_SHORT.map((name) => (
            <span
              key={name}
              className="flex size-[32px] shrink-0 items-center justify-center rounded-[24px] text-[color:var(--component-calendar-text-default,#343438)] type-label-bold-xs"
            >
              {name}
            </span>
          ))}
        </div>
        {rows.map((row, r) => (
          <div key={r} className="flex h-[36px] w-full items-center justify-center">
            {row.map((d, col) => {
              if (d === null) return <span key={col} aria-hidden="true" className="size-[32px] shrink-0" />;
              const key = dayKey(y, m, d);
              const flags = cellFlags(key, col, 6, d === 1, d === total);
              return (
                <Cell
                  key={col}
                  kind="day"
                  label={String(d)}
                  ariaLabel={`${MONTHS_LONG[m - 1]} ${d}, ${y}`}
                  {...flags}
                  disabled={dayDisabled(y, m, d)}
                  onSelect={() => pick(y, m, d)}
                  onHover={() => setHoverKey(key)}
                />
              );
            })}
          </div>
        ))}
      </div>
    );
  }

  function renderMonthPanel(index: number) {
    const { y } = panelMonth(index);
    return (
      <div key={index} className="flex w-[220px] shrink-0 flex-col items-start gap-[4px]" onMouseLeave={() => setHoverKey(null)}>
        {renderHeader(index)}
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="flex h-[36px] w-full items-center justify-center px-[16px]">
            {[0, 1, 2].map((col) => {
              const m = row * 3 + col + 1;
              const key = monthKey(y, m);
              const flags = cellFlags(key, col, 2, false, false);
              return (
                <Cell
                  key={col}
                  kind="month"
                  label={MONTHS_SHORT[m - 1]}
                  ariaLabel={`${MONTHS_LONG[m - 1]} ${y}`}
                  {...flags}
                  disabled={monthDisabled(y, m)}
                  onSelect={() => pick(y, m, 1)}
                  onHover={() => setHoverKey(key)}
                />
              );
            })}
          </div>
        ))}
      </div>
    );
  }

  const panels = Array.from({ length: panelCount }, (_, i) => (view === "day" ? renderDayPanel(i) : renderMonthPanel(i)));

  const pickerMonth = picker ? panelMonth(picker.panel) : null;
  function pickMonthFromPicker(m: number) {
    if (!picker || !pickerMonth) return;
    // Choosing a month in panel N makes that panel show it; the rest of the row follows.
    setBase(addMonths({ y: pickerMonth.y, m }, -picker.panel));
    setPicker(null);
  }
  function pickYearFromPicker(y: number) {
    if (!picker || !pickerMonth) return;
    setBase(view === "day" ? addMonths({ y, m: pickerMonth.m }, -picker.panel) : { y: y - picker.panel, m: base.m });
    setPicker(null);
  }

  const calendars = <div className="flex items-start bg-[var(--component-calendar-background,#FFFFFF)] p-[8px]">{panels}</div>;

  const hasPresets = Boolean(presets && presets.length > 0);

  const zoneOptions = useMemo(() => (timeZones ?? []).map((z) => ({ value: z, label: z })), [timeZones]);
  const applyValue: CalendarRange =
    selection === "range"
      ? currentValue && typeof currentValue === "object"
        ? currentValue
        : { start: null, end: null }
      : { start: typeof currentValue === "string" ? currentValue : null, end: null };
  const canApply = selection === "range" ? applyValue.start !== null && applyValue.end !== null : applyValue.start !== null;

  const timeRow = showTime ? (
    <div className="mt-[16px] flex w-0 min-w-full flex-wrap items-start gap-[8px]">
      <div className="flex w-[140px] shrink-0">
        <TimePicker
          label={selection === "range" ? "Start time" : "Time"}
          fullWidth
          format={timeFormat}
          value={currentStartTime}
          onChange={(t) => {
            setInternalStart(t);
            onStartTimeChange?.(t);
          }}
        />
      </div>
      {selection === "range" ? (
        <div className="flex w-[140px] shrink-0">
          <TimePicker
            label="End time"
            fullWidth
            format={timeFormat}
            value={currentEndTime}
            onChange={(t) => {
              setInternalEnd(t);
              onEndTimeChange?.(t);
            }}
          />
        </div>
      ) : null}
      {zoneOptions.length > 0 ? (
        <div className="flex min-w-[140px] flex-1">
          <Select
            label="Time zone"
            options={zoneOptions}
            value={currentZone}
            clearable={false}
            onChange={(v) => {
              setInternalZone(v);
              onTimeZoneChange?.(v);
            }}
          />
        </div>
      ) : null}
    </div>
  ) : null;

  const padded = hasPresets || showTime;

  return (
    <div
      role="group"
      aria-label={ariaLabel ?? "Calendar"}
      className={`box-border inline-flex w-fit flex-col items-stretch overflow-clip bg-[var(--component-calendar-background,#FFFFFF)] shadow-[var(--component-calendar-elevation-s,0px_2px_8px_0px_rgba(58,59,63,0.18))] ${className}`}
    >
      <div className="flex items-stretch">
      {hasPresets ? (
        <div className="flex w-[134px] shrink-0 flex-col items-start self-stretch border-0 border-r border-solid border-[color:var(--component-calendar-border,#D6D6DD)] bg-[var(--component-calendar-presetarea-background,#F7F7FA)] pt-[8px]">
          <div className="flex h-[48px] w-full items-start px-[16px] pt-[16px] text-[color:var(--component-calendar-text-default,#343438)] type-label-bold-s">{presetsTitle}</div>
          {presets!.map((preset) => {
            const active = preset.id === currentPresetId;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => selectPreset(preset)}
                className={`flex w-full cursor-pointer items-start border-0 bg-transparent px-[4px] py-0 text-left type-label-regular-s ${FOCUS_RING}`}
              >
                <span
                  className={`min-w-0 flex-1 truncate py-[8px] pl-[12px] pr-[4px] ${
                    active
                      ? "bg-[var(--component-calendar-presetarea-activeperiod-background,#CEEDFE)] text-[color:var(--component-calendar-presetarea-activeperiod-text,#343438)]"
                      : "text-[color:var(--component-calendar-text-default,#343438)] hover:bg-[var(--component-calendar-presetarea-hoverperiod-background,#EDF8FF)]"
                  }`}
                >
                  {preset.label}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
      {padded ? (
        <div className="min-w-0 px-[16px] pb-[16px] pt-[8px]">
          {calendars}
          {timeRow}
        </div>
      ) : (
        calendars
      )}
      </div>
      {showActions ? (
        <div className="box-border flex h-[66px] items-center justify-end gap-[12px] border-0 border-t border-solid border-[color:var(--component-calendar-border,#D6D6DD)] bg-[var(--component-calendar-background,#FFFFFF)] px-[16px]">
          <Button variant="secondary" onClick={() => onCancel?.()}>
            Cancel
          </Button>
          <Button
            variant="primary"
            disabled={!canApply}
            onClick={() =>
              onApply?.({
                start: applyValue.start,
                end: applyValue.end,
                startTime: showTime ? currentStartTime : null,
                endTime: showTime && selection === "range" ? currentEndTime : null,
                timeZone: showTime && zoneOptions.length > 0 ? currentZone : null,
              })
            }
          >
            Apply
          </Button>
        </div>
      ) : null}

      <Popover
        open={picker !== null}
        onClose={closePicker}
        anchorRef={pickerAnchor}
        align="center"
        role="dialog"
        aria-label={picker?.kind === "month" ? "Choose month" : "Choose year"}
      >
        {picker?.kind === "month" && pickerMonth ? (
          <MonthPicker selectedMonth={pickerMonth.m} isMonthDisabled={(m) => monthDisabled(pickerMonth.y, m)} onPick={pickMonthFromPicker} />
        ) : null}
        {picker?.kind === "year" && pickerMonth ? <YearPicker years={years} selectedYear={pickerMonth.y} onPick={pickYearFromPicker} /> : null}
      </Popover>
    </div>
  );
}
