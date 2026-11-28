import { describe, expect, it } from '@jest/globals';

import { LESSONS } from '@/content/lessons';
import { changeSincePrevious, evaluateAlert, type FxAlert, fetchFxRates, parseCurrencyApi, parseErApi, recordDay } from '@/features/fx/rates';
import { nextLesson, quizOptions, recordLesson, streakOf } from '@/features/lessons/streak';
import { addMonthsIso, fireTimes, nextOccurrence, offsetChoicesFor, upcomingOccurrences } from '@/features/reminders/recurrence';

describe('daily German lessons', () => {
  it('every lesson has 4 phrases, Nepali and Hindi text and a sound guide', () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(14);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
    for (const l of LESSONS) {
      expect(l.phrases).toHaveLength(4);
      for (const p of l.phrases) {
        expect(p.meaning.ne).toMatch(/[ऀ-ॿ]/);
        expect(p.meaning.hi).toMatch(/[ऀ-ॿ]/);
        expect(p.say).toMatch(/[ऀ-ॿ]/);
      }
      expect(new Set(l.phrases.map((p) => p.meaning.en)).size).toBe(4);
    }
  });

  it('counts a streak ending today or yesterday', () => {
    expect(streakOf(['2026-11-26', '2026-11-27', '2026-11-28'], '2026-11-28')).toBe(3);
    expect(streakOf(['2026-11-26', '2026-11-27'], '2026-11-28')).toBe(2);
    expect(streakOf(['2026-11-25', '2026-11-26'], '2026-11-28')).toBe(0);
    expect(streakOf(['2026-02-28', '2026-03-01'], '2026-03-01')).toBe(2);
    expect(streakOf(['2026-12-31', '2027-01-01'], '2027-01-01')).toBe(2);
  });

  it('records a lesson once per day and keeps the best streak', () => {
    let p = { done: {}, days: [] as string[], best: 0 };
    p = recordLesson(p, 'office-basics', '2026-11-27');
    p = recordLesson(p, 'anmeldung', '2026-11-28');
    p = recordLesson(p, 'bank', '2026-11-28');
    expect(p.days).toEqual(['2026-11-27', '2026-11-28']);
    expect(p.best).toBe(2);
    expect(p.done).toMatchObject({ 'office-basics': '2026-11-27', anmeldung: '2026-11-28' });
  });

  it('picks the first open lesson, then reviews the oldest', () => {
    expect(nextLesson(LESSONS, {}).id).toBe(LESSONS[0]!.id);
    expect(nextLesson(LESSONS, { [LESSONS[0]!.id]: '2026-11-28' }).id).toBe(LESSONS[1]!.id);
    const all = Object.fromEntries(LESSONS.map((l, i) => [l.id, i === 3 ? '2026-01-01' : '2026-11-01']));
    expect(nextLesson(LESSONS, all).id).toBe(LESSONS[3]!.id);
  });

  it('quiz options hold the right answer and two different others', () => {
    const items = LESSONS[0]!.phrases;
    for (let seed = 0; seed < 31; seed++) {
      for (let i = 0; i < items.length; i++) {
        const o = quizOptions(items, i, seed);
        expect(o).toHaveLength(3);
        expect(o).toContain(items[i]);
        expect(new Set(o).size).toBe(3);
      }
    }
  });
});

describe('repeating deadlines', () => {
  it('adds months and clamps to the month end', () => {
    expect(addMonthsIso('2027-01-31', 1)).toBe('2027-02-28');
    expect(addMonthsIso('2028-01-31', 1)).toBe('2028-02-29');
    expect(addMonthsIso('2026-11-15', 3)).toBe('2027-02-15');
    expect(addMonthsIso('2026-12-01', 1)).toBe('2027-01-01');
  });

  it('rolls a past date forward to the next occurrence, keeping the day', () => {
    expect(nextOccurrence('2026-01-31', 'monthly', '2026-03-05')).toBe('2026-03-31');
    expect(nextOccurrence('2026-01-15', 'quarterly', '2026-11-28')).toBe('2027-01-15');
    expect(nextOccurrence('2026-04-01', 'semester', '2026-11-28')).toBe('2027-04-01');
    expect(nextOccurrence('2026-11-28', 'monthly', '2026-11-28')).toBe('2026-11-28');
    expect(nextOccurrence('2025-01-01', 'none', '2026-11-28')).toBe('2025-01-01');
  });

  it('lists upcoming occurrences within the horizon', () => {
    expect(upcomingOccurrences('2026-12-01', 'monthly', '2026-11-28')).toEqual(['2026-12-01', '2027-01-01', '2027-02-01', '2027-03-01', '2027-04-01', '2027-05-01']);
    expect(upcomingOccurrences('2027-01-15', 'semester', '2026-11-28')).toEqual(['2027-01-15', '2027-07-15']);
    expect(upcomingOccurrences('2027-06-01', 'none', '2026-11-28')).toEqual(['2027-06-01']);
  });

  it('only offers notice periods shorter than the repeat', () => {
    expect(offsetChoicesFor('monthly')).toEqual([14, 7, 3, 1]);
    expect(offsetChoicesFor('none')).toContain(90);
  });

  it('fires at 9:00 local before each occurrence, future only', () => {
    const now = new Date(2026, 10, 28, 12, 0);
    const f = fireTimes({ date: '2026-12-01', offsets: [3], repeat: 'monthly' }, now);
    // 28 Nov 9:00 has passed; next is 29 Dec for 1 Jan.
    expect(f[0]!.at).toEqual(new Date(2026, 11, 29, 9, 0));
    expect(f[0]!.occurrence).toBe('2027-01-01');
    expect(fireTimes({ date: '2027-03-01', offsets: [90, 30, 7] }, now).map((x) => x.daysBefore)).toEqual([90, 30, 7]);
  });
});

describe('exchange rate', () => {
  it('reads ExchangeRate-API and derives nothing when both rupees are there', () => {
    const r = parseErApi({ result: 'success', base_code: 'EUR', time_last_update_unix: 1795824001, rates: { INR: 98.5, NPR: 157.7 } });
    expect(r).toMatchObject({ INR: 98.5, NPR: 157.7, source: 'er-api' });
    expect(parseErApi({ result: 'error' })).toBeNull();
    expect(parseErApi({ result: 'success', base_code: 'USD', rates: { INR: 1 } })).toBeNull();
  });

  it('reads currency-api and fills NPR from the 1.6 peg if missing', () => {
    expect(parseCurrencyApi({ date: '2026-11-28', eur: { inr: 100, npr: 160.2 } })).toEqual({ INR: 100, NPR: 160.2, date: '2026-11-28', source: 'currency-api' });
    expect(parseCurrencyApi({ date: '2026-11-28', eur: { inr: 100 } })?.NPR).toBeCloseTo(160);
    expect(parseCurrencyApi({ eur: {} })).toBeNull();
  });

  it('falls back to the next source when one fails', async () => {
    const calls: string[] = [];
    const fake = (async (url: string) => {
      calls.push(url);
      if (url.includes('er-api')) throw new Error('offline');
      return { ok: true, json: async () => ({ date: '2026-11-28', eur: { inr: 99, npr: 158.4 } }) };
    }) as unknown as typeof fetch;
    await expect(fetchFxRates(fake)).resolves.toMatchObject({ INR: 99, source: 'currency-api' });
    expect(calls).toHaveLength(2);
  });

  it('keeps one rate per day and compares with the previous day', () => {
    let h = recordDay([], { INR: 98, NPR: 156.8, date: '2026-11-27', source: 'er-api' });
    h = recordDay(h, { INR: 99, NPR: 158.4, date: '2026-11-28', source: 'er-api' });
    h = recordDay(h, { INR: 99.5, NPR: 159.2, date: '2026-11-28', source: 'er-api' });
    expect(h).toHaveLength(2);
    expect(changeSincePrevious(h, { INR: 99.5, NPR: 159.2, date: '2026-11-28', source: 'er-api' }, 'INR')).toBeCloseTo(1.5);
    expect(changeSincePrevious(h.slice(1), { INR: 99.5, NPR: 159.2, date: '2026-11-28', source: 'er-api' }, 'INR')).toBeNull();
  });

  it('alerts once per crossing and re-arms below the level', () => {
    const at = (NPR: number) => ({ NPR, INR: NPR / 1.6, date: '2026-11-28', source: 'er-api' as const });
    let a: FxAlert = { enabled: true, currency: 'NPR', above: 160, armed: true };
    let r = evaluateAlert(a, at(159)); expect(r.notify).toBe(false); a = r.alert;
    r = evaluateAlert(a, at(160.1)); expect(r.notify).toBe(true); a = r.alert;
    r = evaluateAlert(a, at(161)); expect(r.notify).toBe(false); a = r.alert;
    r = evaluateAlert(a, at(158)); expect(r.notify).toBe(false); a = r.alert;
    expect(a.armed).toBe(true);
    r = evaluateAlert(a, at(160)); expect(r.notify).toBe(true);
    expect(evaluateAlert({ ...a, enabled: false }, at(200)).notify).toBe(false);
  });
});
