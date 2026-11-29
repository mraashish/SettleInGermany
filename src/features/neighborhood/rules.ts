/**
 * Neighborhood rules shared by the screens (spec: docs/NEIGHBORHOOD.md).
 * The database enforces the same rules again (supabase/migrations/…_neighborhood.sql);
 * these copies only give instant feedback in the form.
 */

export const PIN_TYPES = ['shop', 'place', 'tip', 'job'] as const;
export type PinType = (typeof PIN_TYPES)[number];

/** Who can see a pin. Jobs are always 'anyone' (AGG §11). */
export const AUDIENCES = ['anyone', 'city', 'nation', 'university'] as const;
export type Audience = (typeof AUDIENCES)[number];

export const JOB_KINDS = ['minijob', 'werkstudent', 'parttime', 'fulltime', 'internship'] as const;
export type JobKind = (typeof JOB_KINDS)[number];

export const JOB_TAGS = ['no_german', 'weekend', 'evenings', 'near_campus'] as const;
export type JobTag = (typeof JOB_TAGS)[number];

export const GERMAN_LEVELS = ['none', 'a2', 'b1', 'b2'] as const;
export type GermanLevel = (typeof GERMAN_LEVELS)[number];

export const REPORT_REASONS = ['wrong', 'spam', 'scam', 'offensive', 'private', 'illegal', 'cash_job', 'other'] as const;
export type ReportReason = (typeof REPORT_REASONS)[number];

export const TITLE_MAX = 60;
export const NOTE_MAX = 280;
export const MAX_PINS_PER_DAY = 5;

export interface Job {
  kind: JobKind;
  pay: number;
  hours: number;
  compulsory_internship?: boolean;
  german: GermanLevel;
  english_ok: boolean;
  tags: JobTag[];
  apply: string;
}

/** Statutory minimum wage (Mindestlohn), € per hour. The live value comes from the database. */
const MINIMUM_WAGE: { from: string; eur: number }[] = [
  { from: '2026-01-01', eur: 13.9 },
  { from: '2027-01-01', eur: 14.6 },
];

export function minimumWage(on: Date = new Date()): number {
  const day = on.toISOString().slice(0, 10);
  let eur = MINIMUM_WAGE[0].eur;
  for (const w of MINIMUM_WAGE) if (w.from <= day) eur = w.eur;
  return eur;
}

/** "rameshor" → "ra*****": first two letters of the first name, always five stars. */
export function maskName(fullName: string | null | undefined): string | null {
  const first = (fullName ?? '').trim().split(/\s+/)[0];
  if (!first) return null;
  return `${[...first].slice(0, 2).join('')}*****`;
}

/** Phone numbers, emails and links are allowed only in a job's "how to apply" field. */
export function hasContactDetails(text: string): boolean {
  return /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text)
    || /(https?:\/\/|www\.)/i.test(text)
    || /(\+|00)?\d[\d\s/().-]{7,}\d/.test(text);
}

export interface PinDraft {
  type: PinType;
  title: string;
  note: string;
  audience: Audience;
  job?: Partial<Job>;
}

/** Problems with a draft, as i18n keys under neighborhood.errors. Empty when it can be posted. */
export function validateDraft(d: PinDraft, today: Date = new Date()): string[] {
  const errors: string[] = [];
  const title = d.title.trim();
  if (title.length < 3 || title.length > TITLE_MAX) errors.push('title');
  if (d.note.trim().length > NOTE_MAX) errors.push('note');
  if (hasContactDetails(`${title} ${d.note}`)) errors.push('contact');
  if (d.type === 'job') {
    const j = d.job ?? {};
    if (!j.kind) errors.push('jobKind');
    const pay = Number(j.pay);
    const exempt = j.kind === 'internship' && j.compulsory_internship;
    if (!pay || pay <= 0) errors.push('pay');
    else if (pay < minimumWage(today) && !exempt) errors.push('minimumWage');
    const hours = Number(j.hours);
    if (!hours || hours <= 0 || hours > 48) errors.push('hours');
    if (!j.apply?.trim()) errors.push('apply');
  }
  return errors;
}

/** The audience actually stored: jobs are always public. */
export const effectiveAudience = (type: PinType, audience: Audience): Audience => (type === 'job' ? 'anyone' : audience);

/** Which audiences this user can post to, given their Neighborhood profile. */
export function availableAudiences(
  type: PinType,
  profile: { nationality: string | null; university_id: string | null; city: string | null } | null,
): Audience[] {
  if (type === 'job' || !profile) return ['anyone'];
  return AUDIENCES.filter((a) =>
    a === 'anyone'
    || (a === 'city' && !!profile.city)
    || (a === 'nation' && !!profile.nationality)
    || (a === 'university' && !!profile.university_id));
}

/** Days until a pin expires (null = never). */
export function daysLeft(expiresAt: string | null, now: Date = new Date()): number | null {
  if (!expiresAt) return null;
  return Math.max(0, Math.ceil((new Date(expiresAt).getTime() - now.getTime()) / 86_400_000));
}

/** Where "How to apply" goes: a link, an email or a phone number. */
export function applyUrl(apply: string): string | null {
  const a = apply.trim();
  if (/^https?:\/\//i.test(a)) return a;
  if (/^www\./i.test(a)) return `https://${a}`;
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a)) return `mailto:${a}`;
  const digits = a.replace(/[^\d+]/g, '');
  if (digits.length >= 6) return `tel:${digits}`;
  return null;
}
