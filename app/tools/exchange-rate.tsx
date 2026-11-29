import { pageMetadata } from '@/lib/metadata';
import { ExchangeRateScreen } from '@/features/fx/ExchangeRateScreen';

export function generateMetadata() {
  return pageMetadata({ title: 'Euro to Nepali and Indian rupee', path: '/tools/exchange-rate' });
}

export default ExchangeRateScreen;
