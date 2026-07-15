import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
    title: '404 — Page not found',
    description: 'This shoreline is empty. Head back to the ESTADLY atlas and explore seafood restaurants across Egypt.',
    robots: {
        index: false,
        follow: false
    }
};

export default function NotFound() {
    return (
        <div className="mx-auto mt-20 flex w-full max-w-5xl flex-col items-center gap-0 px-4 pb-24 md:mt-28 md:flex-row md:items-center md:gap-16 md:px-6">

            {/* ── Illustration ── */}
            <div
                className="relative w-full max-w-sm shrink-0 md:w-96"
                data-estadly-fade-left
            >
                <Image
                    src="/images/restaurants/hero-coastal.jpg"
                    alt="Empty shoreline — page not found"
                    width={600}
                    height={500}
                    className="w-full rounded-[36px] object-cover shadow-estadly"
                    priority
                />
                {/* Overlay badge */}
                <div className="absolute -bottom-4 -right-4 rounded-2xl border border-white bg-shell/95 px-5 py-3 shadow-estadly backdrop-blur-sm">
                    <p className="font-display text-4xl font-semibold text-ocean-deep">404</p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-turquoise">
                        Lost at sea
                    </p>
                </div>
            </div>

            {/* ── Content ── */}
            <div
                className="mt-12 flex flex-col items-start gap-5 md:mt-0"
                data-estadly-fade-right
            >
                <p className="text-xs font-semibold uppercase tracking-[0.36em] text-turquoise">
                    404 — Not found
                </p>
                <h1 className="font-display text-4xl text-ocean-deep md:text-5xl">
                    This shoreline is empty
                </h1>
                <p className="max-w-md text-base leading-relaxed text-ocean/75">
                    The kitchen you navigated toward doesn&apos;t exist or has moved.
                    Wander back to the atlas and pick another glowing menu instead —
                    there&apos;s plenty of seafood left to discover.
                </p>

                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <Link
                        href="/restaurants"
                        className="inline-flex min-h-13 items-center justify-center rounded-full bg-ocean-deep px-8 text-[15px] font-semibold text-shell shadow-soft transition hover:bg-ocean hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                    >
                        Browse restaurants
                    </Link>
                    <Link
                        href="/"
                        className="inline-flex min-h-13 items-center justify-center rounded-full border border-ocean/20 bg-white/80 px-8 text-[15px] font-semibold text-ocean-deep shadow-soft transition hover:bg-white hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                    >
                        Back to home
                    </Link>
                </div>
            </div>
        </div>
    );
}
