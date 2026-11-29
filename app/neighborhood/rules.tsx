import { pageMetadata } from '@/lib/metadata';
import { RulesScreen } from '@/features/neighborhood/RulesScreen';

export default RulesScreen;

export function generateMetadata() {
  return pageMetadata({ title: 'Neighborhood rules', path: '/neighborhood/rules' });
}
