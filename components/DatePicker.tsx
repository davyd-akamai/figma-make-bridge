// Figma: Date picker, node 169:7039 —
// https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=169-7039
// The Figma component is a bare 24px calendar icon (`calendar-24`, 169:6444) in five states (Default 169:7038,
// Hover 169:7036, Filled 169:7035, Focus 169:7037, Disabled 169:7034) with the Calendar panel (161:12841) opening
// below it, right edge aligned with the icon (it flips to left-aligned / above when it would leave the viewport). Icon colors come from tokens/datePicker.json.
// State collapse (same precedent as TextField/Select): Default/Hover/Focus/Disabled are `:hover` / `:focus-visible` /
// `disabled`; Filled is derived from `value` being set. The panel being open also shows the Focus color.
// Figma draws no focus ring, only the Focus color, so none is added.
// Behaviour follows CDS's `cds-date-picker` (Lit source, reference only: slotted trigger toggles a floating panel,
// Esc / outside click close it) except where the user decided otherwise: picking a date never closes the panel,
// only Esc, an outside click, the trigger, or Apply / Cancel (with `showActions`) do.
// Composes Calendar and the shared internal Popover; single-date only (the Figma shows one day).

import { useCallback, useRef, useState } from "react";
import Calendar, { type CalendarApplyPayload, type CalendarValue } from "./Calendar";
import type { TimePickerFormat } from "./TimePicker";
import { CalendarIcon } from "./icons";
import Popover from "./internal/Popover";

export interface DatePickerProps {
  /** Controlled date, "YYYY-MM-DD". `null` = nothing picked. */
  value?: string | null;
  defaultValue?: string | null;
  /** Fires when the date is committed: on every pick, or on Apply when `showActions` is set. */
  onChange?: (value: string | null) => void;
  /** Controlled open state of the panel. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Greys out the icon and prevents opening. */
  disabled?: boolean;
  /** Earliest / latest selectable date, "YYYY-MM-DD". */
  min?: string;
  max?: string;
  /** Per-day rule: return `true` to disable a day. Receives "YYYY-MM-DD". */
  isDisabled?: (date: string) => boolean;
  /** Initially displayed month, "YYYY-MM". Default: the month of the value, else the current month. */
  defaultMonth?: string;
  /** Adds the time row (and optional time zone select) under the calendar. */
  showTime?: boolean;
  timeFormat?: TimePickerFormat;
  timeZones?: string[];
  /** Adds Cancel / Apply. The pick is then only committed (and `onChange` fired) on Apply; Cancel and Esc discard it. */
  showActions?: boolean;
  /** Fires on Apply, with the time and time zone when `showTime` is on. */
  onApply?: (payload: CalendarApplyPayload) => void;
  onCancel?: () => void;
  /** Accessible name of the icon button. Default "Choose date". */
  "aria-label"?: string;
  className?: string;
}

const ICON_COLORS =
  "text-[color:var(--component-datepicker-default-icon,#3D3D42)] hover:text-[color:var(--component-datepicker-hover-icon,#009CDE)] focus-visible:text-[color:var(--component-datepicker-focus-icon,#0174BC)]";
const ICON_FILLED = "text-[color:var(--component-datepicker-filled-icon,#0174BC)] hover:text-[color:var(--component-datepicker-hover-icon,#009CDE)] focus-visible:text-[color:var(--component-datepicker-focus-icon,#0174BC)]";
const ICON_OPEN = "text-[color:var(--component-datepicker-focus-icon,#0174BC)]";
const ICON_DISABLED = "cursor-not-allowed text-[color:var(--component-datepicker-disabled-icon,#A3A3AB)]";

export default function DatePicker({
  value: valueProp,
  defaultValue = null,
  onChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  min,
  max,
  isDisabled,
  defaultMonth,
  showTime = false,
  timeFormat,
  timeZones,
  showActions = false,
  onApply,
  onCancel,
  "aria-label": ariaLabel = "Choose date",
  className = "",
}: DatePickerProps) {
  const anchorRef = useRef<HTMLButtonElement>(null);
  const [innerValue, setInnerValue] = useState<string | null>(defaultValue);
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  // With `showActions` a pick is only a draft until Apply.
  const [draft, setDraft] = useState<string | null>(null);

  const value = valueProp !== undefined ? valueProp : innerValue;
  const open = !disabled && (openProp !== undefined ? openProp : innerOpen);

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInnerOpen(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );

  const commit = (next: string | null) => {
    if (valueProp === undefined) setInnerValue(next);
    onChange?.(next);
  };

  const toggle = () => {
    if (disabled) return;
    if (!open) setDraft(value);
    setOpen(!open);
  };

  // Esc / outside click: with actions that is a cancel, so the draft is dropped.
  const dismiss = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const shown = showActions ? draft : value;

  const colors = disabled ? ICON_DISABLED : open ? ICON_OPEN : value ? ICON_FILLED : ICON_COLORS;

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        disabled={disabled}
        onClick={toggle}
        className={`m-0 inline-flex size-[24px] shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 outline-none ${colors} ${className}`}
      >
        <CalendarIcon size={24} aria-hidden="true" />
      </button>
      <Popover
        open={open}
        onClose={dismiss}
        anchorRef={anchorRef}
        align="end"
        flip
        gap="var(--global-spacing-s4, 4px)"
        role="dialog"
        aria-label={ariaLabel}
      >
        <Calendar
          aria-label="Calendar"
          value={shown}
          onChange={(next: CalendarValue) => {
            const date = typeof next === "string" ? next : null;
            if (showActions) setDraft(date);
            else commit(date);
          }}
          defaultMonth={defaultMonth ?? (shown ?? value)?.slice(0, 7)}
          min={min}
          max={max}
          isDisabled={isDisabled}
          showTime={showTime}
          timeFormat={timeFormat}
          timeZones={timeZones}
          showActions={showActions}
          onApply={(payload) => {
            commit(payload.start);
            onApply?.(payload);
            setOpen(false);
          }}
          onCancel={() => {
            onCancel?.();
            setOpen(false);
          }}
        />
      </Popover>
    </>
  );
}
