import { createPersistedStore } from '@/lib/createStore';
import type { LessonProgress } from '@/features/lessons/streak';

/** Daily German lesson progress — on this phone only. */
export interface LessonsState extends LessonProgress {
  /** Daily practice reminder (local notification). */
  remind: boolean;
  remindHour: number;
  remindId: string | null;
}

export const lessonsStore = createPersistedStore<LessonsState>('lessons.v1', {
  done: {}, days: [], best: 0, remind: false, remindHour: 19, remindId: null,
});
export const useLessons = lessonsStore.useStore;
