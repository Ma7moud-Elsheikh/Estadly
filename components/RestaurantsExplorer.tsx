'use client';

import {  Suspense, useDeferredValue, useMemo, useTransition, type FormEvent } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { RestaurantCard } from '@/components/RestaurantCard';
import {
    cities,
    FOOD_CATEGORIES,
    restaurantMatchesFoodFilter,
    restaurants
} from '@/data/restaurants';

function ClearFiltersButton() {
    const router = useRouter();
    const pathname = usePathname();
    return (
        <button
            type="button"
            className="text-[13px] font-semibold uppercase tracking-[0.2em] text-ocean-deep/60 transition hover:text-ocean-deep"
            onClick={() => router.replace(pathname, { scroll: false })}
        >
            Clear filters
        </button>
    );
}

function RestaurantsExplorerInner() {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();
    const [, startTransition] = useTransition();

    const searchParam = params.get('search')?.trim() ?? '';
    const cityParam = params.get('city') && params.get('city') !== 'all'
        ? params.get('city')!
        : null;
    const typeParam = params.get('type') && params.get('type') !== 'all'
        ? params.get('type')!
        : null;

    const deferredSearch = useDeferredValue(searchParam);

    const filtered = useMemo(() => {
        const q = deferredSearch.toLowerCase();
        return restaurants.filter((r) => {
            const matchCity = !cityParam || r.city === cityParam;
            const matchType = restaurantMatchesFoodFilter(r, typeParam);
            const matchSearch =
                !q ||
                r.name.toLowerCase().includes(q) ||
                r.shortDescription.toLowerCase().includes(q) ||
                r.description.toLowerCase().includes(q) ||
                r.city.toLowerCase().includes(q) ||
                r.cuisineTags.some((t) => t.toLowerCase().includes(q));
            return matchCity && matchType && matchSearch;
        });
    }, [cityParam, typeParam, deferredSearch]);

    function navigateWithFilters(patch: URLSearchParams) {
        startTransition(() => {
            router.replace(
                `${pathname}${patch.toString() ? `?${patch}` : ''}`,
                { scroll: false }
            );
        });
    }

    function buildPatch(fd: FormData) {
        const next = new URLSearchParams();
        const search = String(fd.get('search') ?? '').trim();
        if (search) next.set('search', search);
        const city = String(fd.get('city') ?? 'all');
        if (city !== 'all') next.set('city', city);
        const type = String(fd.get('type') ?? 'all');
        if (type !== 'all') next.set('type', type);
        return next;
    }

    function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        navigateWithFilters(buildPatch(new FormData(e.currentTarget)));
    }

    function applyLive(next: Partial<{ search: string; city: string; type: string }>) {
        const patch = new URLSearchParams(params.toString());
        const search = next.search ?? params.get('search') ?? '';
        const city = next.city ?? params.get('city') ?? 'all';
        const type = next.type ?? params.get('type') ?? 'all';

        patch.delete('search');
        patch.delete('city');
        patch.delete('type');

        if (search.trim()) patch.set('search', search.trim());
        if (city !== 'all') patch.set('city', city);
        if (type !== 'all') patch.set('type', type);

        navigateWithFilters(patch);
    }

    const hasFilters = !!(searchParam || cityParam || typeParam);

    return (
        <section className="mx-auto mt-14 w-full max-w-6xl space-y-10 px-4 md:mt-18 md:px-6 lg:mt-20">

            {/* ── Header ── */}
            <div className="space-y-3" data-estadly-reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-turquoise">
                    Directory
                </p>
                <h1 className="font-display text-4xl text-ocean-deep md:text-5xl">
                    Seafood restaurants across Egypt
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-ocean/80">
                    Filter kitchens by city and craving — grills, fries, hearty mixed
                    seafood — then skim menus priced in Egyptian pounds for calm
                    WhatsApp ordering.
                </p>
            </div>

            {/* ── Filter form ── */}
            <form
                onSubmit={onSubmit}
                aria-label="Filter restaurants"
                className="grid gap-5 rounded-[36px] border border-white bg-shell/94 p-5 shadow-soft backdrop-blur-sm md:p-7 lg:grid-cols-[1.08fr_repeat(3,minmax(0,1fr))]"
                data-estadly-reveal
            >
                <fieldset className="contents">
                    <legend className="sr-only">Filter options</legend>

                    {/* Search */}
                    <label className="flex flex-col gap-2 lg:col-span-1">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ocean-deep/65">
                            Search
                        </span>
                        <input
                            type="search"
                            name="search"
                            defaultValue={searchParam}
                            aria-label="Search by restaurant name or city"
                            placeholder="Cairo grills, shrimp, Alex..."
                            className="rounded-2xl border border-white/80 bg-white/90 px-4 py-3 text-sm font-medium text-ocean-deep shadow-soft placeholder:text-ocean/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                        />
                    </label>

                    {/* City */}
                    <label className="flex flex-col gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ocean-deep/65">
                            City
                        </span>
                        <select
                            name="city"
                            value={cityParam ?? 'all'}
                            aria-label="Filter by city"
                            onChange={(e) =>
                                applyLive({
                                    city: e.target.value,
                                    search: searchParam,
                                    type: typeParam ?? 'all'
                                })
                            }
                            className="rounded-2xl border border-white/80 bg-white/90 px-4 py-3 text-sm font-medium text-ocean-deep shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                        >
                            <option value="all">All cities</option>
                            {cities.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </label>

                    {/* Food type */}
                    <label className="flex flex-col gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ocean-deep/65">
                            Food type
                        </span>
                        <select
                            name="type"
                            value={typeParam ?? 'all'}
                            aria-label="Filter by food type"
                            onChange={(e) =>
                                applyLive({
                                    city: cityParam ?? 'all',
                                    search: searchParam,
                                    type: e.target.value
                                })
                            }
                            className="rounded-2xl border border-white/80 bg-white/90 px-4 py-3 text-sm font-medium text-ocean-deep shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                        >
                            <option value="all">All cuisines</option>
                            {FOOD_CATEGORIES.map((f) => (
                                <option key={f} value={f}>{f}</option>
                            ))}
                        </select>
                    </label>

                    {/* Actions */}
                    <div className="flex flex-col justify-end gap-3">
                        <button
                            type="submit"
                            className="h-11.5 w-full rounded-full bg-ocean-deep text-sm font-semibold text-shell shadow-soft transition hover:bg-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                        >
                            Search
                        </button>
                        {hasFilters && <ClearFiltersButton />}
                    </div>
                </fieldset>
            </form>

            {/* ── Results ── */}
            {!filtered.length ? (
                <div
                    className="rounded-[28px] border border-white bg-shell/94 px-10 py-16 text-center shadow-soft backdrop-blur"
                    data-estadly-reveal
                >
                    <p className="font-display text-2xl text-ocean-deep">
                        No kitchens found
                    </p>
                    <p className="mt-3 text-base text-ocean/70">
                        Nothing surfaced with those filters — try widening the city or cuisine.
                    </p>
                    <ClearFiltersButton />
                </div>
            ) : (
                <output aria-live="polite" className="block">
                    <div className="mb-4 flex items-center justify-between" data-estadly-reveal>
                        <p className="text-sm font-medium text-ocean/70">
                            <span className="font-semibold text-ocean-deep">
                                {filtered.length}
                            </span>{' '}
                            {filtered.length === 1 ? 'kitchen' : 'kitchens'} found
                        </p>
                        {hasFilters && <ClearFiltersButton />}
                    </div>

                    <span className="sr-only">
                        {filtered.length} matching restaurants
                    </span>

                    <div
                        className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
                        data-estadly-stagger
                    >
                        {filtered.map((restaurant, index) => (
                            <RestaurantCard
                                key={restaurant.id}
                                restaurant={restaurant}
                                priority={index < 3}
                            />
                        ))}
                    </div>
                </output>
            )}
        </section>
    );
}

export function RestaurantsExplorer() {
    return (
        <Suspense fallback={null}>
            <RestaurantsExplorerInner />
        </Suspense>
    );
}
