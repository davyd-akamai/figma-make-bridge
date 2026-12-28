// Pure year/month/day arithmetic for Calendar. Dates travel as zone-less strings ("YYYY-MM-DD", or
// "YYYY-MM" in the month view), exactly like TimePicker's "HH:mm": nothing here builds a local-time
// `Date`, so there is no timezone or DST handling to get wrong. Months are 1-12.

export interface YearMonth {
  y: number;
  m: number;
}

export interface ParsedDate extends YearMonth {
  /** `null` for a month-only string ("2022-08"). */
  d: number | null;
}

const ISO = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/;

export const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function daysInMonth(y: number, m: number): number {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

/** 0 = Sunday. */
export function weekdayOf(y: number, m: number, d: number): number {
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function parseDate(value: string | null | undefined): ParsedDate | null {
  if (!value) return null;
  const match = ISO.exec(value.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = match[3] === undefined ? null : Number(match[3]);
  if (m < 1 || m > 12) return null;
  if (d !== null && (d < 1 || d > daysInMonth(y, m))) return null;
  return { y, m, d };
}

const pad = (n: number, width = 2) => String(n).padStart(width, "0");

export function toIsoDay(y: number, m: number, d: number): string {
  return `${pad(y, 4)}-${pad(m)}-${pad(d)}`;
}

export function toIsoMonth(y: number, m: number): string {
  return `${pad(y, 4)}-${pad(m)}`;
}

export function addMonths({ y, m }: YearMonth, n: number): YearMonth {
  const index = y * 12 + (m - 1) + n;
  return { y: Math.floor(index / 12), m: (((index % 12) + 12) % 12) + 1 };
}

export const dayKey = (y: number, m: number, d: number) => y * 10000 + m * 100 + d;
export const monthKey = (y: number, m: number) => y * 100 + m;

/** Today as a year/month/day, read once from the local clock. */
export function todayParts(): { y: number; m: number; d: number } {
  const now = new Date();
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

/** Rows of 7 cells for a month grid, Sunday first; `null` pads the days outside the month. */
export function buildMonthRows(y: number, m: number): Array<Array<number | null>> {
  const offset = weekdayOf(y, m, 1);
  const total = daysInMonth(y, m);
  const cells: Array<number | null> = [];
  for (let i = 0; i < offset; i += 1) cells.push(null);
  for (let d = 1; d <= total; d += 1) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  const rows: Array<Array<number | null>> = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
  return rows;
}
