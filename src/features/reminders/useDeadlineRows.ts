import { daysUntil } from '@/lib/deadline';
import { type Reminder, useReminders } from '@/store/reminders';
import { localDay } from '../lessons/streak';
import { useRoadmapData } from '../roadmap/useRoadmapData';
import { nextOccurrence, type Repeat } from './recurrence';
import { reminderTitle } from './schedule';

export type DeadlineRow = { id: string; title: string; date: string; reminder?: Reminder; repeat?: Repeat; href?: string };

/** Roadmap deadlines and the user’s own reminders (repeating ones at their next date), soonest first. */
export function useDeadlineRows(): DeadlineRow[] {
  const reminders = useReminders();
  const { deadlines } = useRoadmapData();
  const today = localDay();
  return [
    ...deadlines.map((v) => ({ id: `task-${v.id}`, title: v.title, date: v.due!, href: v.href })),
    ...reminders.map((r) => ({ id: r.id, title: reminderTitle(r), date: nextOccurrence(r.date, r.repeat ?? 'none', today), reminder: r, repeat: r.repeat })),
  ].sort((a, b) => daysUntil(a.date) - daysUntil(b.date));
}
