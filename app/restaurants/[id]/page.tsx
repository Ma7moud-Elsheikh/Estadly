import { MenuSection } from '@/components/MenuSection';
import { RestaurantGallery } from '@/components/RestaurantGallery';
import { getRestaurantById, restaurants } from '@/data/restaurants';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const MENU_ORDER = {
    fish: 0,
    shrimp: 1,
    mixed: 2,
    meals: 3
} as const;

type PageProps = {
    params: Promise<{ id: string }>;
};

export function generateStaticParams() {
    return restaurants.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { id } = await params;
    const restaurant = getRestaurantById(id);
    if (!restaurant) return { title: 'Restaurant not found' };

    const title = `${restaurant.name} — Seafood in ${restaurant.city}`;
    const url = `/restaurants/${restaurant.id}`;

    return {
        title: restaurant.name,
        description: restaurant.description,
        alternates: { canonical: url },
        openGraph: {
            title,
            description: restaurant.shortDescription,
            url,
            type: 'website',
            images: [
                {
                    url: restaurant.heroImage,
                    width: 1200,
                    height: 630,
                    alt: `${restaurant.name} — ${restaurant.city}`
                }
            ]
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description: restaurant.shortDescription,
            images: [restaurant.heroImage]
        }
    };
}

/* ── JSON-LD ── */
function RestaurantJsonLd({
    restaurant
}: {
    restaurant: NonNullable<ReturnType<typeof getRestaurantById>>;
}) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://estadly.eg';

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Restaurant',
        name: restaurant.name,
        description: restaurant.description,
        address: {
            '@type': 'PostalAddress',
            addressLocality: restaurant.city,
            addressCountry: 'EG'
        },
        servesCuisine: restaurant.cuisineTags,
        url: `${siteUrl}/restaurants/${restaurant.id}`,
        image: restaurant.heroImage,
        telephone: `+${restaurant.whatsappNumber}`,
        menu: `${siteUrl}/restaurants/${restaurant.id}`,
        hasMenu: {
            '@type': 'Menu',
            name: `${restaurant.name} Menu`,
            hasMenuSection: restaurant.menuSections.map((section) => ({
                '@type': 'MenuSection',
                name: section.title,
                hasMenuItem: section.items.map((item) => ({
                    '@type': 'MenuItem',
                    name: item.name,
                    image: item.image,
                    offers: {
                        '@type': 'Offer',
                        price: item.priceEgp,
                        priceCurrency: 'EGP'
                    }
                }))
            }))
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}

export default async function RestaurantDetailPage({ params }: PageProps) {
    const { id } = await params;
    const restaurant = getRestaurantById(id);
    if (!restaurant) notFound();

    const sections = [...restaurant.menuSections].sort(
        (a, b) => MENU_ORDER[a.slug] - MENU_ORDER[b.slug]
    );

    const orderHref = buildWhatsAppOrderUrl(restaurant.name, restaurant.whatsappNumber);

    return (
        <>
            <RestaurantJsonLd restaurant={restaurant} />

            <article className="flex flex-1 flex-col">
                {/* ── Hero ── */}
                <div className="relative isolate h-[clamp(340px,60vw,620px)] w-full overflow-hidden">
                    <Image
                        src={restaurant.heroImage}
                        alt={`${restaurant.name} — seafood restaurant in ${restaurant.city}`}
                        priority
                        fill
                        sizes="100vw"
                        className="object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-black/35" />

                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/90 via-black/35 to-black/20" />

                    <div className="absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pb-10 text-shell md:flex-row md:items-end md:justify-between md:px-6">
                        <div data-estadly-fade-left>
                            <Link
                                href="/restaurants"
                                className="text-xs font-semibold uppercase tracking-[0.32em] text-seafoam/90 transition hover:text-white"
                            >
                                ← Restaurants
                            </Link>
                            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.36em] text-white/85">
                                {restaurant.city}
                            </p>
                            <h1 className="mt-3 font-display text-4xl md:text-[3.48rem]">
                                {restaurant.name}
                            </h1>
                            <div className="mt-6 flex flex-wrap gap-3">
                                {restaurant.cuisineTags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full bg-white/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] backdrop-blur-sm"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <a
                            href={orderHref}
                            target="_blank"
                            rel="noreferrer noopener"
                            data-estadly-fade-right
                            className="inline-flex min-h-13.5 w-full shrink-0 items-center justify-center rounded-full bg-turquoise px-8 text-base font-semibold text-ocean-deep shadow-estadly transition hover:brightness-[1.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shell md:w-auto md:min-w-55"
                        >
                            Order now
                        </a>
                    </div>
                </div>

                {/* ── Description ── */}
                <section className="mx-auto mb-16 mt-12 w-full max-w-6xl px-4 md:px-6">
                    <div
                        className="rounded-[42px] border border-white bg-shell/94 p-8 shadow-soft backdrop-blur-sm md:p-12"
                        data-estadly-reveal
                    >
                        <p className="text-xs uppercase tracking-[0.36em] text-ocean-deep/55">
                            Story · atmosphere · ingredients
                        </p>
                        <p className="mt-8 text-lg leading-relaxed text-ocean/85 md:text-xl">
                            {restaurant.description}
                        </p>
                    </div>
                </section>

                {/* ── Gallery ── */}
                {restaurant.gallery?.length > 0 && (
                    <RestaurantGallery
                        images={restaurant.gallery}
                        restaurantName={restaurant.name}
                    />
                )}

                {/* ── Menu ── */}
                <section
                    aria-label="Restaurant menu"
                    className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-32 md:px-6"
                >
                    <div
                        className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
                        data-estadly-reveal
                    >
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-turquoise">
                                Menu atlas
                            </p>
                            <h2 className="mt-2 font-display text-3xl md:text-[2.6rem] text-ocean-deep">
                                Fish · Shrimp · Mixed seafood · Meals
                            </h2>
                        </div>

                        <a
                            href={orderHref}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center justify-center rounded-full bg-ocean-deep px-9 py-3.5 text-sm font-semibold text-shell shadow-soft transition hover:bg-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                        >
                            Order on WhatsApp
                        </a>
                    </div>

                    <div className="flex flex-col gap-10 lg:gap-12">
                        {sections.map((section) => (
                            <MenuSection key={section.id} section={section} />
                        ))}
                    </div>

                    {/* ── Final CTA ── */}
                    <div
                        className="rounded-[36px] border border-white bg-white/92 p-8 text-ocean-deep shadow-soft backdrop-blur"
                        data-estadly-scale
                    >
                        <p className="font-display text-2xl">Ready for your table?</p>
                        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ocean/80">
                            We open WhatsApp with a gentle ESTADLY-intro so the kitchen knows you
                            are browsing their menu right now.
                        </p>
                        <a
                            href={orderHref}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="mt-6 inline-flex min-h-12.5 items-center justify-center rounded-full bg-turquoise px-7 text-[15px] font-semibold text-ocean-deep shadow-soft transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-deep/30"
                        >
                            Start your order message
                        </a>
                    </div>
                </section>
            </article>
        </>
    );
}
