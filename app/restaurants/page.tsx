import { RestaurantsExplorer } from '@/components/RestaurantsExplorer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Restaurant directory',
    description:
        'Search and filter curated seafood kitchens across Egyptian cities — Cairo, Alexandria, Tanta and more. Open menus tailored for WhatsApp concierge ordering.',
    openGraph: {
        title: 'Seafood Restaurant Directory — ESTADLY',
        description:
            'Browse and filter every seafood kitchen on ESTADLY — by city, cuisine type, or name.',
        images: [
            {
                url: '/images/og/og-restaurants.jpg',
                width: 1200,
                height: 630,
                alt: 'ESTADLY Restaurant Directory'
            }
        ]
    },
    alternates: {
        canonical: '/restaurants'
    }
};

export default function RestaurantsPage() {
    return <RestaurantsExplorer />;
}
