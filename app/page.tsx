import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedSection } from '@/components/home/FeaturedSection';
import { CategoriesSection } from '@/components/home/CategoriesSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Discover Egypt's seafood coastlines",
    description:
        "Explore curated seafood restaurants across Egypt's coastlines — from Cairo harbour grills to Alexandria corniche classics. Browse menus and order via WhatsApp instantly.",
    openGraph: {
        title: "Discover Egypt's seafood coastlines — ESTADLY",
        description:
            "Explore curated seafood restaurants across Egypt — menus, vibes, and one-tap WhatsApp ordering.",
        images: [
            {
                url: '/images/restaurants/hero-coastal.jpg',
                width: 1200,
                height: 630,
                alt: "ESTADLY — Egypt's seafood coastlines"
            }
        ]
    }
};

export default function HomePage() {
    return (
        <div className="flex flex-1 flex-col">
            <HeroSection bannerSrc="/images/restaurants/hero-coastal.jpg" />
            <FeaturedSection />
            <CategoriesSection />
        </div>
    );
}
