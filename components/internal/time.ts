// Internal time helpers for TimePicker — not part of the public package surface (not re-exported
// from index.ts). A time of day is a plain number of seconds since midnight (0–86399) so there is
// no Date/timezone handling anywhere; the public value is an "HH:mm" / "HH:mm:ss" string.
// The text patterns and parse/format rules are ported from CDS's `time-picker-utils.ts`
// (core-design-system/packages/cds-components/src/components/time-picker/) — reference only.

export type TimeFormat = "12h" | "24h";

const VALUE_RE = /^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/;
const TIME_12H_NO_SEC = /^(0?[1-9]|1[0-2]):([0-5]\d) ?([aApP][mM])$/;
const TIME_12H_WITH_SEC = /^(0?[1-9]|1[0-2]):([0-5]\d):([0-5]\d) ?([aApP][mM])$/;
const TIME_24H_NO_SEC = /^([01]?\d|2[0-3]):([0-5]\d)$/;
const TIME_24H_WITH_SEC = /^([01]?\d|2[0-3]):([0-5]\d):([0-5]\d)$/;

const pad = (n: number) => String(n).padStart(2, "0");

/** "HH:mm" or "HH:mm:ss" (24h) -> seconds since midnight, or null if it isn't one. */
export function parseValue(value: string | null | undefined): number | null {
  if (!value) return null;
  const m = VALUE_RE.exec(value.trim());
  if (!m) return null;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3] ?? 0);
}

/** Seconds since midnight -> the public "HH:mm" / "HH:mm:ss" value string. */
export function toValue(totalSeconds: number, withSeconds: boolean): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return withSeconds ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(h)}:${pad(m)}`;
}

/** Seconds since midnight -> what the user sees: "08:15 AM", "08:15:30 AM", "08:15" or "08:15:30". */
export function formatTime(totalSeconds: number, format: TimeFormat, withSeconds: boolean): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const mmss = withSeconds ? `${pad(m)}:${pad(s)}` : pad(m);
  if (format === "24h") return `${pad(h)}:${mmss}`;
  return `${pad(h % 12 || 12)}:${mmss} ${h >= 12 ? "PM" : "AM"}`;
}

/** Typed text -> seconds since midnight, or null when it doesn't match the current format. */
export function parseTime(text: string, format: TimeFormat, withSeconds: boolean): number | null {
  const t = text.trim();
  if (format === "24h") {
    const m = (withSeconds ? TIME_24H_WITH_SEC : TIME_24H_NO_SEC).exec(t);
    if (!m) return null;
    return Number(m[1]) * 3600 + Number(m[2]) * 60 + (withSeconds ? Number(m[3]) : 0);
  }
  const m = (withSeconds ? TIME_12H_WITH_SEC : TIME_12H_NO_SEC).exec(t);
  if (!m) return null;
  let h = Number(m[1]);
  const meridian = (withSeconds ? m[4] : m[3]).toUpperCase();
  if (meridian === "AM") h = h === 12 ? 0 : h;
  else h = h === 12 ? 12 : h + 12;
  return h * 3600 + Number(m[2]) * 60 + (withSeconds ? Number(m[3]) : 0);
}

/** Placeholder pattern shown in an empty field (Figma: "hh:mm"). */
export function defaultPlaceholder(format: TimeFormat, withSeconds: boolean): string {
  if (format === "24h") return withSeconds ? "HH:mm:ss" : "HH:mm";
  return withSeconds ? "hh:mm:ss" : "hh:mm";
}

/** Every time the dropdown offers: hours stepping by `hourStep`, minutes by `minuteStep`, inside [min, max]. */
export function buildTimeList(hourStep: number, minuteStep: number, min: number | null, max: number | null): number[] {
  const hStep = Math.max(1, Math.floor(hourStep));
  const mStep = Math.max(1, Math.floor(minuteStep));
  const lo = min ?? 0;
  const hi = max ?? 86399;
  const out: number[] = [];
  for (let h = 0; h < 24; h += hStep) {
    for (let m = 0; m < 60; m += mStep) {
      const t = h * 3600 + m * 60;
      if (t >= lo && t <= hi) out.push(t);
    }
  }
  return out;
}
