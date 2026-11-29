import { pageMetadata } from '@/lib/metadata';
import { NeighborhoodScreen } from '@/features/neighborhood/NeighborhoodScreen';

export default NeighborhoodScreen;

export function generateMetadata() {
  return pageMetadata({ title: 'Neighborhood', description: 'A shared map from Nepali and Indian students in Germany: shops, places worth visiting, tips and part-time jobs.', path: '/neighborhood' });
}
