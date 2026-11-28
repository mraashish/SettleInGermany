import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';

import { fxStore } from '@/store/fx';
import { refreshRates } from './check';

/**
 * Rate alert in the background: the OS wakes the app now and then (at most every
 * few hours, when it suits the battery) to check the rate. Registered only while
 * the alert is on. Must be defined at module scope (imported from app/_layout).
 */
const TASK = 'fx-rate-alert';

TaskManager.defineTask(TASK, async () => {
  try {
    await refreshRates();
    return BackgroundTask.BackgroundTaskResult.Success;
  } catch {
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export async function syncFxBackgroundTask() {
  try {
    const on = fxStore.get().alert.enabled;
    const registered = await TaskManager.isTaskRegisteredAsync(TASK);
    if (on && !registered) await BackgroundTask.registerTaskAsync(TASK, { minimumInterval: 60 * 4 });
    if (!on && registered) await BackgroundTask.unregisterTaskAsync(TASK);
  } catch {
    /* background tasks unavailable (Expo Go, restricted) — the alert still runs when the app opens */
  }
}
