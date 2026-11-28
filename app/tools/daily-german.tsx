import { pageMetadata } from '@/lib/metadata';
import { LessonScreen } from '@/features/lessons/LessonScreen';

export function generateMetadata() {
  return pageMetadata({ title: 'Daily German lesson', path: '/tools/daily-german' });
}

export default LessonScreen;
