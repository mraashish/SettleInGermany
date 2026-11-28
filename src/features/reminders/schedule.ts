import i18n from '@/i18n';
import { formatDate } from '@/lib/deadline';
import { cancelReminder, requestPermission, scheduleReminder } from '@/services/notifications';
import { type Reminder, remindersStore, upsertReminder } from '@/store/reminders';
import { localDay } from '../lessons/streak';
import { nextOccurrence } from './recurrence';

export const KINDS = ['visa', 'permit', 'blockedPayout', 'semesterFee', 'rundfunk', 'insurance', 'passport', 'tax', 'other'] as const;
export type Kind = (typeof KINDS)[number];

/** Title in the current language for preset kinds; the typed title for “other”. */
export const reminderTitle = (r: Pick<Reminder, 'title' | 'kind'>) =>
  r.kind && r.kind !== 'other' && (KINDS as readonly string[]).includes(r.kind) ? i18n.t(`reminders.kinds.${r.kind}`) : r.title;

function copy(r: Reminder) {
  const title = reminderTitle(r);
  return (days: number, occurrence: string) => ({
    title: i18n.t('reminders.notifTitle', { title, count: days }),
    body: r.note || i18n.t('reminders.notifBody', { date: formatDate(occurrence, i18n.language) }),
  });
}

/** Schedule (or re-schedule) local notifications and save. */
export async function saveReminder(r: Reminder, ask = true) {
  if (ask ? await requestPermission() : true) r = { ...r, notificationIds: await scheduleReminder(r, copy(r)) };
  upsertReminder(r);
  return r;
}

export { cancelReminder };

/**
 * On app start: move repeating reminders whose date has passed to their next
 * occurrence and schedule the next notifications. Never asks for permission.
 */
export async function refreshRecurringReminders(today = localDay()) {
  for (const r of remindersStore.get().items) {
    const repeat = r.repeat ?? 'none';
    if (repeat === 'none' || r.date >= today) continue;
    const next = { ...r, date: nextOccurrence(r.date, repeat, today) };
    try {
      await saveReminder(next, false);
    } catch {
      upsertReminder(next);
    }
  }
}
