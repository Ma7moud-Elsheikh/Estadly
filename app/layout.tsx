import { Footer } from '@/components/Footer';
import { MotionProvider } from '@/components/MotionProvider';
import { Navbar, NavbarSkeleton } from '@/components/Navbar';
import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';

const sans = Plus_Jakarta_Sans({
    variable: '--font-geist-sans',
    subsets: ['latin'],
    display: 'swap'
});

const display = Cormorant_Garamond({
    variable: '--font-display',
    subsets: ['latin'],
    weight: ['500', '600', '700'],
    display: 'swap'
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://estadly.eg';
const siteTitle = 'ESTADLY — Seafood across Egypt';
const siteDescription =
    "Discover Egypt's best seafood spots. Browse restaurants, explore curated menus, and order instantly through WhatsApp with ESTADLY.";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: siteTitle,
        template: '%s · ESTADLY'
    },
    description: siteDescription,
    keywords: [
        'ESTADLY',
        'seafood Egypt',
        'seafood restaurants Egypt',
        'seafood Cairo',
        'seafood Alexandria',
        'seafood Hurghada',
        'WhatsApp food ordering Egypt',
        'Egyptian seafood menu',
        'مطاعم سمك مصر',
        'سي فود مصر'
    ],
    authors: [{ name: 'ESTADLY', url: siteUrl }],
    creator: 'ESTADLY',
    publisher: 'ESTADLY',
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1
        }
    },
    openGraph: {
        title: siteTitle,
        description:
            'Browse curated seafood restaurants across Egypt — menus, vibes, and one-tap WhatsApp ordering.',
        type: 'website',
        locale: 'en_EG',
        url: siteUrl,
        siteName: 'ESTADLY',
        images: [
            {
                url: '/images/restaurants/hero-coastal.jpg',
                width: 1200,
                height: 630,
                alt: 'ESTADLY — Seafood across Egypt'
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        title: siteTitle,
        description: siteDescription,
        images: ['/images/restaurants/hero-coastal.jpg']
    },
    alternates: {
        canonical: siteUrl
    },
    icons: {
        icon: [{ url: '/images/logo/logo.png', type: 'image/png' }],
        apple: [{ url: '/images/logo/logo.png', sizes: '180x180', type: 'image/png' }]
    },
    manifest: '/manifest.json'
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${sans.variable} ${display.variable} h-full`}>
            <body className="relative flex min-h-dvh flex-col antialiased">
                <a
                    href="#main"
                    className="fixed left-6 top-0 z-100 -translate-y-full rounded-b-xl bg-shell px-4 py-2.5 text-sm font-semibold text-ocean-deep shadow-estadly transition-transform duration-200 ease-out focus-visible:z-110 focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2"
                >
                    Skip to content
                </a>
                <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                    <div
                        aria-hidden
                        className="absolute -right-28 top-44 h-120 w-120 rounded-full bg-turquoise/15 blur-[100px]"
                    />
                    <div
                        aria-hidden
                        className="absolute -left-32 bottom-40 h-105 w-105 rounded-full bg-ocean/10 blur-[90px]"
                    />
                </div>

                <Suspense fallback={<NavbarSkeleton />}>
                    <Navbar />
                </Suspense>

                <MotionProvider>
                    <main
                        id="main"
                        className="flex min-h-0 flex-1 flex-col pb-20 md:pb-28 lg:pb-32"
                    >
                        {children}
                    </main>

                    <Footer />
                </MotionProvider>
            </body>
        </html>
    );
}
