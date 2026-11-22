import HomeClient from '@/components/HomeClient';
import {
  CURRENCIES,
  FEATURED_TREKS,
  INDIAN_PACKAGES,
  KAILASH_ROUTES,
} from '@/lib/expeditions';

export default function HomePage() {
  return (
    <HomeClient
      currencies={CURRENCIES}
      kailashRoutes={KAILASH_ROUTES}
      indianPackages={INDIAN_PACKAGES}
      featuredTreks={FEATURED_TREKS}
    />
  );
}
