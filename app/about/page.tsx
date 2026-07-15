import type { Metadata } from 'next';
import Link from 'next/link';
import { buildEstadlyWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
    title: 'About ESTADLY',
    description:
        'ESTADLY is a calm seafood discovery platform for Egypt — browse curated restaurants from Cairo to Alexandria, skim menus priced in EGP, and order instantly via WhatsApp.',
    alternates: {
        canonical: '/about'
    },
    openGraph: {
        title: 'About ESTADLY — Seafood discovery across Egypt',
        description:
            'No accounts, no dashboards — just curated seafood menus and one-tap WhatsApp ordering across Egypt.',
        images: [
            {
                url: '/images/og/og-about.jpg',
                width: 1200,
                height: 630,
                alt: 'About ESTADLY'
            }
        ]
    }
};

const FEATURES = [
    {
        icon: '🗺️',
        title: 'Curated atlas',
        description:
            'Hand-picked seafood restaurants from Cairo harbour grills to Alexandria corniche classics.'
    },
    {
        icon: '💬',
        title: 'One-tap WhatsApp ordering',
        description:
            'Every "Order now" opens WhatsApp with a pre-filled message — no copy-pasting, no confusion.'
    },
    {
        icon: '♿',
        title: 'Accessible by design',
        description:
            'Skip links, focus rings, reduced-motion support — built for everyone from day one.'
    },
    {
        icon: '⚡',
        title: 'Instant & lightweight',
        description:
            'Static pages, no login walls, no trackers — loads fast on any connection across Egypt.'
    },
    {
        icon: '🪙',
        title: 'Prices in EGP',
        description:
            'Every menu item is priced in Egyptian pounds — no surprises, no currency conversions.'
    },
    {
        icon: '🔄',
        title: 'Ready for tomorrow',
        description:
            'Built as an MVP today — architecture is clean and ready for live inventory and loyalty tiers.'
    }
] as const;

export default function AboutPage() {
    const whatsappUrl = buildEstadlyWhatsAppUrl('Hello, I would like to learn more about ESTADLY');

    return (
        <div className="mx-auto mt-14 w-full max-w-5xl px-4 pb-24 md:mt-18 md:px-6 lg:mt-20">
            {/* ── Hero card ── */}
            <div
                className="rounded-[42px] border border-white bg-shell/94 p-10 shadow-soft backdrop-blur-sm md:p-14"
                data-estadly-reveal
            >
                <p className="text-xs font-semibold uppercase tracking-[0.38em] text-turquoise">
                    About
                </p>
                <h1 className="mt-5 font-display text-4xl text-ocean-deep md:text-5xl">
                    Calm concierge for Egyptian seafood explorers
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ocean/75">
                    ESTADLY is a serene storefront for discovering seafood restaurants from the Nile
                    metropolis to luminous coastlines — without accounts, dashboards, or payment
                    rails.
                </p>

                <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ocean/80">
                    <p>
                        Browse menus, skim pricing in EGP, then land in WhatsApp with a thoughtfully
                        prefilled greeting — the kitchen already knows you&apos;re browsing their
                        menu on ESTADLY.
                    </p>
                    <p>
                        Behind the serene UI lives static data today, poised for a future where live
                        inventory, concierge routing, or loyalty tiers can glide in without
                        disrupting the typography or layout language you&apos;re seeing now.
                    </p>
                </div>
            </div>

            {/* ── Features grid ── */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-estadly-stagger>
                {FEATURES.map((feature) => (
                    <div
                        key={feature.title}
                        data-estadly-stagger-item
                        className="rounded-[28px] border border-white bg-shell/94 p-7 shadow-soft backdrop-blur-sm"
                    >
                        <span className="text-3xl" aria-hidden>
                            {feature.icon}
                        </span>
                        <h2 className="mt-4 font-display text-xl text-ocean-deep">
                            {feature.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-ocean/75">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* ── CTA card ── */}
            <div
                className="mt-8 rounded-[42px] border border-white bg-ocean-deep p-10 shadow-estadly md:p-14"
                data-estadly-scale
            >
                <p className="text-xs font-semibold uppercase tracking-[0.38em] text-seafoam/80">
                    Ready to explore?
                </p>
                <h2 className="mt-4 font-display text-3xl text-shell md:text-4xl">
                    Dive into Egypt&apos;s seafood scene
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
                    From charcoal grills in Cairo to corniche classics in Alexandria — your next
                    seafood table is one tap away.
                </p>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <Link
                        href="/restaurants"
                        className="inline-flex min-h-13 items-center justify-center rounded-full bg-shell px-8 text-[15px] font-semibold text-ocean-deep shadow-soft transition hover:-translate-y-px hover:shadow-estadly focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                    >
                        Browse restaurants
                    </Link>
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-13 items-center justify-center rounded-full bg-turquoise px-8 text-[15px] font-semibold text-ocean-deep shadow-soft transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shell"
                    >
                        WhatsApp ESTADLY concierge
                    </a>
                </div>
            </div>
        </div>
    );
}
