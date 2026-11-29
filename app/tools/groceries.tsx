import { pageMetadata } from '@/lib/metadata';
import { GroceriesScreen } from '@/features/groceries/GroceriesScreen';

export function generateMetadata() {
  return pageMetadata({ title: 'Supermarket deals this week', path: '/tools/groceries' });
}

export default GroceriesScreen;
