// Figma: Time picker, node 159:8721 — https://www.figma.com/design/BP7Y1Gc9sz2HLrcXFHMFhg/Internal-ADS-library?node-id=159-8721
// A variant set of 7 states (Default/Hover/Focus/Selected/Disabled/Error/Read only), each a 160px wide
// (min 140 / max 200) 34px field: a text input + a trailing 20px clock icon. Focus shows a dropdown
// (the shared Dropdown panel: `.dropdown-item` rows, hover = `component/dropdown/background/hover`,
// shadow S) listing times; Error adds red "Warning text" below the field. Behaviour comes from CDS's
// `cds-time-picker` (Lit source, reference only): typed input is parsed against the display format,
// invalid / out-of-range text turns the field red and is kept until corrected, the dropdown is a
// list of times stepped by `hourStep`/`minuteStep` and filtered by `min`/`max`, with full keyboard support.
//
// Same collapse onto CSS as TextField/Select: Hover is a plain `:hover`, Focus is `focus-within:`,
// Default vs Selected is just whether the field has a value (placeholder vs solid text).
//
// Divergences from CDS, on purpose:
//  - `value` is a zone-less "HH:mm" (or "HH:mm:ss") string, not a Date, so there is no `tz` prop — a
//    time-of-day string has no date or zone to convert. (Per design-owner decision, 2026-12-28.)
//  - Placeholder follows Figma ("hh:mm"), not CDS ("hh:mm AM").
//  - Read-only keeps Figma's 12px left padding (TextField's read-only drops it to 0).
//  - Label / helper / info-icon props mirror TextField and Select; Figma's Time picker itself only
//    shows the field and its error text — those extras were added by design-owner request.
// Popover/dropdown positioning reuses `components/internal/Popover.tsx` (same as Select).

import { useId, useLayoutEffect, useMemo, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { ClockIcon, InfoIcon } from "./icons";
import Popover from "./internal/Popover";
import { buildTimeList, defaultPlaceholder, formatTime, parseTime, parseValue, toValue, type TimeFormat } from "./internal/time";
import Tooltip from "./Tooltip";

export type TimePickerLabelPosition = "top" | "left";
export type TimePickerFormat = TimeFormat;

export interface TimePickerProps {
  /** Controlled value: 24-hour "HH:mm" (or "HH:mm:ss" with `seconds`), e.g. "08:15" or "20:15". `null` = empty. */
  value?: string | null;
  defaultValue?: string | null;
  /** Fires with the new value when a valid time is picked or typed, and with `null` when the field is emptied. */
  onChange?: (value: string | null) => void;
  /** Fires with the typed text when it isn't a valid time (or is outside `min`/`max`). `onChange` does not fire. */
  onInvalidInput?: (text: string) => void;
  /** How the time is shown and typed: "12h" (08:15 AM) or "24h" (20:15). Default "12h". The `value` string is always 24h. */
  format?: TimePickerFormat;
  /** Also edit seconds (hh:mm:ss). The dropdown still lists whole minutes. Default false. */
  seconds?: boolean;
  /** Hour increment of the dropdown list. Default 1. */
  hourStep?: number;
  /** Minute increment of the dropdown list. Default 15. */
  minuteStep?: number;
  /** Earliest allowed time, 24h "HH:mm" / "HH:mm:ss". Earlier times are hidden from the list and flagged when typed. */
  min?: string;
  /** Latest allowed time, 24h "HH:mm" / "HH:mm:ss". */
  max?: string;
  /** Empty-field hint. Default follows `format`/`seconds` ("hh:mm", "HH:mm", ...). */
  placeholder?: string;
  /** Field label text. Omit to render no label. */
  label?: string;
  /** Placement of `label` relative to the field. Ignored when `label` is omitted. */
  labelPosition?: TimePickerLabelPosition;
  /** Supplementary guidance below the field. Hidden while `errorText` is shown. */
  helperText?: string;
  /** Error message shown below the field; also switches the field into its error/red-border state. */
  errorText?: string;
  /** Shows the info icon next to the field (wrapped in a Tooltip showing `infoText`). */
  infoIcon?: boolean;
  infoText?: string;
  onInfoIconClick?: () => void;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  id?: string;
  /** Fill the parent's width instead of the default 160px (min 140, max 200). Use when a layout dictates the width. */
  fullWidth?: boolean;
  className?: string;
  "aria-label"?: string;
}

const FIELD_PADDING =
  "gap-[var(--global-spacing-s16,16px)] pl-[var(--global-spacing-s12,12px)] pr-[var(--global-spacing-s8,8px)] py-[var(--global-spacing-s6,6px)]";

// `hover:` and `focus-within:` have equal specificity, so guard the lower-priority hover with
// `:not(:focus-within)` and let focus win deterministically (same pattern as TextField).
const BOX_INTERACTIVE =
  "border-[var(--component-timepicker-default-border,#83838C)] [&:hover:not(:focus-within)]:border-[var(--component-timepicker-hover-border,#3D3D42)] focus-within:border-[var(--component-timepicker-focus-border,#0174BC)]";

const BOX_ERROR = "border-[var(--component-timepicker-error-border,#D63C42)]";

const BOX_DISABLED =
  "cursor-not-allowed border-[var(--component-timepicker-disabled-border,#C2C2CA)] bg-[var(--component-timepicker-disabled-background,#EDEDF2)]";

export default function TimePicker({
  value,
  defaultValue = null,
  onChange,
  onInvalidInput,
  format = "12h",
  seconds = false,
  hourStep = 1,
  minuteStep = 15,
  min,
  max,
  placeholder,
  label,
  labelPosition = "top",
  helperText,
  errorText,
  infoIcon = false,
  infoText,
  onInfoIconClick,
  disabled = false,
  readOnly = false,
  required = false,
  id,
  fullWidth = false,
  className,
  "aria-label": ariaLabel,
}: TimePickerProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const listboxId = `${fieldId}-listbox`;

  const [internalValue, setInternalValue] = useState<string | null>(defaultValue);
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  // Raw text while the user is typing, `null` when the field just mirrors `value`.
  const [editingText, setEditingText] = useState<string | null>(null);
  const [invalidInput, setInvalidInput] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const currentValue = value !== undefined ? value : internalValue;
  const currentSeconds = parseValue(currentValue);
  const minSeconds = parseValue(min);
  const maxSeconds = parseValue(max);
  const items = useMemo(() => buildTimeList(hourStep, minuteStep, minSeconds, maxSeconds), [hourStep, minuteStep, minSeconds, maxSeconds]);

  const hasValue = currentSeconds !== null;
  const displayText = editingText ?? (hasValue ? formatTime(currentSeconds, format, seconds) : "");
  const error = Boolean(errorText) || invalidInput;
  const hint = placeholder ?? defaultPlaceholder(format, seconds);

  useLayoutEffect(() => {
    if (open && highlightedIndex >= 0) {
      listRef.current?.querySelector(`[data-index="${highlightedIndex}"]`)?.scrollIntoView({ block: "nearest" });
    }
  }, [open, highlightedIndex]);

  // The list holds whole minutes, so "selected" compares hours and minutes only (as CDS does).
  function indexOfTime(total: number | null): number {
    if (total === null) return -1;
    return items.findIndex((t) => Math.floor(t / 60) === Math.floor(total / 60));
  }

  function isForbidden(total: number): boolean {
    return (minSeconds !== null && total < minSeconds) || (maxSeconds !== null && total > maxSeconds);
  }

  function commit(total: number | null) {
    const next = total === null ? null : toValue(total, seconds);
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  }

  function openDropdown() {
    if (disabled || readOnly || items.length === 0) return;
    setHighlightedIndex(indexOfTime(currentSeconds));
    setOpen(true);
  }

  function closeDropdown() {
    setOpen(false);
    setHighlightedIndex(-1);
  }

  function selectItem(total: number) {
    setInvalidInput(false);
    setEditingText(null);
    commit(total);
    closeDropdown();
    inputRef.current?.focus();
  }

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    const text = e.target.value;
    setEditingText(text);
    if (text.trim() === "") {
      setInvalidInput(false);
      setEditingText(null);
      commit(null);
      return;
    }
    const parsed = parseTime(text, format, seconds);
    if (parsed === null || isForbidden(parsed)) {
      setInvalidInput(true);
      onInvalidInput?.(text);
      return;
    }
    setInvalidInput(false);
    setEditingText(null);
    commit(parsed);
    if (open) setHighlightedIndex(indexOfTime(parsed));
  }

  function handleBlur() {
    // Invalid text stays visible (and red) until it is corrected; valid text already mirrors `value`.
    if (!invalidInput) setEditingText(null);
    closeDropdown();
  }

  function moveHighlight(delta: 1 | -1) {
    if (items.length === 0) return;
    setHighlightedIndex((i) => (i < 0 ? (delta > 0 ? 0 : items.length - 1) : Math.min(Math.max(i + delta, 0), items.length - 1)));
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (disabled || readOnly) return;
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter") {
        e.preventDefault();
        openDropdown();
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        moveHighlight(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        moveHighlight(-1);
        break;
      case "Home":
        e.preventDefault();
        setHighlightedIndex(0);
        break;
      case "End":
        e.preventDefault();
        setHighlightedIndex(items.length - 1);
        break;
      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < items.length) selectItem(items[highlightedIndex]);
        else closeDropdown();
        break;
      case "Escape":
        e.preventDefault();
        closeDropdown();
        break;
      case "Tab":
        closeDropdown();
        break;
    }
  }

  const errorId = errorText ? `${fieldId}-message` : undefined;
  const helperId = !errorText && helperText ? `${fieldId}-message` : undefined;

  // Figma keeps the info icon as a sibling *outside* the bordered field, like TextField/Select.
  const infoIconButton = infoIcon && (
    <Tooltip content={infoText} className="shrink-0">
      <button
        type="button"
        onClick={onInfoIconClick}
        aria-label={infoText ?? "More information"}
        className="flex h-[34px] shrink-0 cursor-pointer items-center justify-center px-[var(--global-spacing-s8,8px)] text-[color:var(--component-timepicker-default-infoicon,#696970)]"
      >
        <InfoIcon size={20} />
      </button>
    </Tooltip>
  );

  const labelClass = `type-label-bold-s shrink-0 text-[color:var(--component-timepicker-label,#343438)] ${
    labelPosition === "left" ? "flex h-[34px] items-center" : "block pb-[var(--global-spacing-s8,8px)]"
  }`;
  const rowClass = `${fullWidth ? "flex w-full" : "inline-flex max-w-full"} items-start ${labelPosition === "left" ? "gap-[var(--global-spacing-s12,12px)]" : "flex-col"} ${className ?? ""}`;
  // Figma: 160px wide, min 140, max 200.
  const columnClass = fullWidth ? "w-full min-w-0" : "w-[160px] min-w-[140px] max-w-[200px]";

  if (readOnly) {
    return (
      <div className={rowClass}>
        {label && <span className={labelClass}>{label}</span>}
        <div className={`flex items-start ${fullWidth ? "w-full" : ""}`}>
          <div className={`flex h-[34px] items-center pl-[var(--global-spacing-s12,12px)] pr-[var(--global-spacing-s8,8px)] ${columnClass}`}>
            <span className="type-label-regular-s min-w-0 flex-1 truncate text-[color:var(--component-timepicker-readonly-text,#343438)]" aria-label={label ?? ariaLabel}>
              {hasValue ? formatTime(currentSeconds, format, seconds) : ""}
            </span>
          </div>
          {infoIconButton}
        </div>
      </div>
    );
  }

  const iconColor = disabled
    ? "text-[color:var(--component-timepicker-disabled-icon,#A3A3AB)]"
    : "text-[color:var(--component-timepicker-default-icon,#3D3D42)]";
  const textColor = disabled
    ? "text-[color:var(--component-timepicker-disabled-text,#A3A3AB)]"
    : "text-[color:var(--component-timepicker-filled-text,#343438)]";
  const placeholderColor = disabled
    ? "placeholder:text-[color:var(--component-timepicker-disabled-text,#A3A3AB)]"
    : "placeholder:text-[color:var(--component-timepicker-default-text,#696970)]";
  const cursorClass = disabled ? "" : "cursor-text";

  return (
    <div className={rowClass}>
      {label && (
        <label htmlFor={fieldId} className={labelClass}>
          {label}
        </label>
      )}
      <div className={`flex items-start ${fullWidth ? "w-full" : ""}`}>
        <div className={columnClass}>
          <div
            ref={fieldRef}
            className={`box-border flex h-[34px] w-full min-w-0 items-center border border-solid bg-[var(--component-timepicker-default-background,#FFFFFF)] ${FIELD_PADDING} ${
              disabled ? BOX_DISABLED : error ? BOX_ERROR : BOX_INTERACTIVE
            }`}
          >
            <input
              ref={inputRef}
              id={fieldId}
              type="text"
              role="combobox"
              autoComplete="off"
              aria-haspopup="listbox"
              aria-expanded={open}
              aria-controls={listboxId}
              aria-autocomplete="none"
              aria-activedescendant={open && highlightedIndex >= 0 ? `${listboxId}-option-${highlightedIndex}` : undefined}
              aria-invalid={error || undefined}
              aria-describedby={errorId ?? helperId}
              aria-label={ariaLabel ?? (label ? undefined : hint)}
              aria-required={required || undefined}
              disabled={disabled}
              value={displayText}
              placeholder={hint}
              onChange={handleInputChange}
              onClick={() => {
                if (!open) openDropdown();
              }}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              className={`type-label-regular-s h-[16px] w-full min-w-0 flex-1 border-none bg-transparent p-0 outline-none placeholder:italic disabled:cursor-not-allowed ${placeholderColor} ${textColor} ${cursorClass}`}
            />
            <button
              type="button"
              tabIndex={-1}
              disabled={disabled}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                if (open) closeDropdown();
                else openDropdown();
                inputRef.current?.focus();
              }}
              aria-label={open ? "Close time list" : "Open time list"}
              className={`inline-flex shrink-0 items-center justify-center ${iconColor} ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
              <ClockIcon size={20} />
            </button>
          </div>

          <Popover open={open} onClose={closeDropdown} anchorRef={fieldRef} align="start" matchAnchorWidth>
            <ul
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-label={label ?? hint}
              className="mt-[var(--global-spacing-s4,4px)] max-h-[200px] overflow-y-auto bg-[var(--component-dropdown-background-default,#FFFFFF)] py-[var(--global-spacing-s4,4px)] shadow-[var(--component-dropdown-elevation-s,0px_2px_8px_0px_rgba(58,59,63,0.18))]"
            >
              {items.map((t, index) => (
                <li
                  key={t}
                  id={`${listboxId}-option-${index}`}
                  data-index={index}
                  role="option"
                  aria-selected={index === indexOfTime(currentSeconds)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => selectItem(t)}
                  className={`type-label-regular-s cursor-pointer px-[var(--global-spacing-s12,12px)] py-[var(--global-spacing-s8,8px)] text-[color:var(--component-dropdown-text-default,#343438)] ${
                    index === highlightedIndex ? "bg-[var(--component-dropdown-background-hover,#EDF8FF)]" : ""
                  }`}
                >
                  {formatTime(t, format, false)}
                </li>
              ))}
            </ul>
          </Popover>
          {errorText && (
            <p id={errorId} className="type-label-semibold-xs w-full pt-[var(--global-spacing-s4,4px)] pr-[var(--global-spacing-s24,24px)] text-[color:var(--component-timepicker-error-hinttext,#B82329)]">
              {errorText}
            </p>
          )}
          {!errorText && helperText && (
            <p id={helperId} className="type-label-semibold-xs w-full pt-[var(--global-spacing-s4,4px)] pr-[var(--global-spacing-s24,24px)] text-[color:var(--component-timepicker-default-hinttext,#696970)]">
              {helperText}
            </p>
          )}
        </div>
        {infoIconButton}
      </div>
    </div>
  );
}
