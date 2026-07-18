'use client';

import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, useEffect, useState } from 'react';
import { RestaurantCard } from '@/components/RestaurantCard';
import { restaurants } from '@/data/restaurants';

/* Prevent GSAP from running during hydration */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

gsap.registerPlugin(ScrollTrigger);

const featuredKitchens = restaurants.filter((r) => r.featured);

export function FeaturedSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const mountedRef = useRef(false);

    /* Ensure GSAP only runs after hydration is complete */
    useIsomorphicLayoutEffect(() => {
        mountedRef.current = true;
    }, []);

    useIsomorphicLayoutEffect(() => {
        if (!mountedRef.current) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            /* Header reveal */
            gsap.fromTo(
                headerRef.current,
                { opacity: 0, y: 32 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.75,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: headerRef.current,
                        start: 'top 88%'
                    }
                }
            );

            /* Cards stagger — each card slides up with slight rotation */
            const cards = gridRef.current?.querySelectorAll<HTMLElement>('article');
            if (cards?.length) {
                gsap.fromTo(
                    cards,
                    { opacity: 0, y: 56, rotateX: 6, scale: 0.97 },
                    {
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        scale: 1,
                        duration: 0.8,
                        ease: 'power3.out',
                        stagger: { amount: 0.4 },
                        scrollTrigger: {
                            trigger: gridRef.current,
                            start: 'top 86%'
                        }
                    }
                );
            }
        }, sectionRef.current);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            aria-labelledby="featured-heading"
            className="mx-auto mt-24 w-full max-w-6xl px-4 md:px-6"
        >
            <div
                ref={headerRef}
                className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
            >
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.34em] text-turquoise">
                        Spotlight picks
                    </p>
                    <h2
                        id="featured-heading"
                        className="mt-2 font-display text-3xl md:text-[2.65rem] text-ocean-deep"
                    >
                        Featured shoreline kitchens
                    </h2>
                </div>
                <Link
                    href="/restaurants"
                    className="rounded-full px-5 py-2 text-sm font-semibold text-ocean transition hover:bg-white md:mb-1"
                >
                    Explore all kitchens →
                </Link>
            </div>

            <div
                ref={gridRef}
                className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3"
                style={{ perspective: '1000px' }}
            >
                {featuredKitchens.map((restaurant, index) => (
                    <RestaurantCard
                        key={restaurant.id}
                        restaurant={restaurant}
                        priority={index === 0}
                    />
                ))}
            </div>
        </section>
    );
}
