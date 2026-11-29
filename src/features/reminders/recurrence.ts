/**
 * Repeating deadlines (blocked-account payout every month, Rundfunkbeitrag every
 * quarter, semester fee every 6 months…). A reminder stores its next date; when it
 * passes, the date rolls forward and notifications are scheduled again.
 */
export type Repeat = 'none' | 'monthly' | 'quarterly' | 'semester' | 'yearly';
export const REPEATS: Repeat[] = ['none', 'monthly', 'quarterly', 'semester', 'yearly'];
export const REPEAT_MONTHS: Record<Exclude<Repeat, 'none'>, number> = { monthly: 1, quarterly: 3, semester: 6, yearly: 12 };

/** Default days-before for each repeat (shorter periods → shorter notice). */
export const DEFAULT_OFFSETS_FOR: Record<Repeat, number[]> = {
  none: [90, 30, 7], monthly: [3], quarterly: [14, 3], semester: [30, 7], yearly: [30, 7],
};

export const OFFSET_CHOICES = [90, 60, 30, 14, 7, 3, 1];

/** Offsets that make sense for a period (no “90 days before” on a monthly payment). */
export const offsetChoicesFor = (repeat: Repeat) =>
  repeat === 'none' ? OFFSET_CHOICES : OFFSET_CHOICES.filter((d) => d < REPEAT_MONTHS[repeat] * 28);

const parse = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number];
  return { y, m, d };
};
const fmt = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

/** Add months, keeping the day but clamping to the month’s end (31 Jan + 1 → 28/29 Feb). */
export function addMonthsIso(iso: string, n: number, anchorDay?: number): string {
  const { y, m, d } = parse(iso);
  const day = anchorDay ?? d;
  const total = y * 12 + (m - 1) + n;
  const ny = Math.floor(total / 12);
  const nm = (total % 12) + 1;
  const last = new Date(Date.UTC(ny, nm, 0)).getUTCDate();
  return fmt(ny, nm, Math.min(day, last));
}

/** The first occurrence on or after `today` (yyyy-mm-dd). */
export function nextOccurrence(iso: string, repeat: Repeat, today: string): string {
  if (repeat === 'none' || iso >= today) return iso;
  const step = REPEAT_MONTHS[repeat];
  const anchor = parse(iso).d;
  let k = 0;
  let cur = iso;
  while (cur < today && k < 1200) {
    k += 1;
    cur = addMonthsIso(iso, step * k, anchor);
  }
  return cur;
}

/** Upcoming occurrences from `from` within `horizonMonths`, at most `max`. */
export function upcomingOccurrences(iso: string, repeat: Repeat, from: string, horizonMonths = 13, max = 6): string[] {
  const first = nextOccurrence(iso, repeat, from);
  if (repeat === 'none') return [first];
  const step = REPEAT_MONTHS[repeat];
  const anchor = parse(iso).d;
  const end = addMonthsIso(from, horizonMonths);
  const out: string[] = [];
  for (let k = 0; out.length < max; k += 1) {
    const d = addMonthsIso(first, step * k, anchor);
    if (d > end) break;
    out.push(d);
  }
  return out;
}

export interface FireTime { at: Date; daysBefore: number; occurrence: string }

/** Every notification time for a reminder, 9:00 local, future only, soonest first. */
export function fireTimes(r: { date: string; offsets: number[]; repeat?: Repeat }, now = new Date(), max = 12): FireTime[] {
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const out: FireTime[] = [];
  for (const occ of upcomingOccurrences(r.date, r.repeat ?? 'none', today)) {
    const { y, m, d } = parse(occ);
    for (const days of r.offsets) {
      const at = new Date(y, m - 1, d - days, 9, 0, 0, 0);
      if (at.getTime() > now.getTime()) out.push({ at, daysBefore: days, occurrence: occ });
    }
  }
  return out.sort((a, b) => a.at.getTime() - b.at.getTime()).slice(0, max);
}
