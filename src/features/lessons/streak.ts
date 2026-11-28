import type { Lesson } from '@/content/lessons';

/** Local calendar day as yyyy-mm-dd (streaks follow the phone's clock, not UTC). */
export function localDay(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

const prevDay = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number];
  return localDay(new Date(y, m - 1, d - 1));
};

export interface LessonProgress {
  /** lesson id → day it was last completed */
  done: Record<string, string>;
  /** Days with at least one finished lesson, ascending, unique. */
  days: string[];
  best: number;
}

/** Consecutive practice days ending today, or yesterday (today is still open). */
export function streakOf(days: string[], today = localDay()): number {
  const set = new Set(days);
  let cur = set.has(today) ? today : prevDay(today);
  let n = 0;
  while (set.has(cur)) {
    n += 1;
    cur = prevDay(cur);
  }
  return n;
}

export function recordLesson(p: LessonProgress, lessonId: string, today = localDay()): LessonProgress {
  const days = p.days.includes(today) ? p.days : [...p.days, today].sort().slice(-400);
  const streak = streakOf(days, today);
  return { done: { ...p.done, [lessonId]: today }, days, best: Math.max(p.best, streak) };
}

/** First lesson not done yet; once all are done, the one practised longest ago (review). */
export function nextLesson(lessons: Lesson[], done: Record<string, string>): Lesson {
  const open = lessons.find((l) => !done[l.id]);
  if (open) return open;
  return [...lessons].sort((a, b) => (done[a.id]! < done[b.id]! ? -1 : done[a.id]! > done[b.id]! ? 1 : 0))[0]!;
}

/** Three answer options for a quiz question: the right one plus two others, in a stable shuffled order. */
export function quizOptions<T>(items: T[], index: number, seed: number): T[] {
  const others = items.filter((_, i) => i !== index);
  const pick = [others[seed % others.length]!, others[(seed + 1) % others.length]!].filter((x, i, a) => a.indexOf(x) === i);
  const opts = [items[index]!, ...pick];
  const shift = (seed + index) % opts.length;
  return [...opts.slice(shift), ...opts.slice(0, shift)];
}
