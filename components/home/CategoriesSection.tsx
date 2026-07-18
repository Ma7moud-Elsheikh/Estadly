'use client';

import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, useEffect, useState } from 'react';
import { FOOD_CATEGORIES } from '@/data/restaurants';
import { buildEstadlyWhatsAppUrl } from '@/lib/whatsapp';

/* Prevent GSAP from running during hydration */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

gsap.registerPlugin(ScrollTrigger);

export function CategoriesSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const tagsRef = useRef<HTMLDivElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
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
            /* Card border draw effect — scale from center */
            gsap.fromTo(
                cardRef.current,
                { opacity: 0, scale: 0.97, y: 40 },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 0.85,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: 'top 88%'
                    }
                }
            );

            /* Header text reveal */
            gsap.fromTo(
                headerRef.current!.children,
                { opacity: 0, y: 24 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: 'power2.out',
                    stagger: 0.12,
                    scrollTrigger: {
                        trigger: headerRef.current,
                        start: 'top 85%'
                    }
                }
            );

            /* Category tags — wave stagger */
            const tags = tagsRef.current?.children;
            if (tags?.length) {
                gsap.fromTo(
                    tags,
                    { opacity: 0, y: 20, scale: 0.92 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.5,
                        ease: 'back.out(1.4)',
                        stagger: {
                            amount: 0.5,
                            from: 'start'
                        },
                        scrollTrigger: {
                            trigger: tagsRef.current,
                            start: 'top 87%'
                        }
                    }
                );
            }

            /* CTA box slide up */
            gsap.fromTo(
                ctaRef.current,
                { opacity: 0, y: 28 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: ctaRef.current,
                        start: 'top 90%'
                    }
                }
            );
        }, sectionRef.current);

        return () => ctx.revert();
    }, []);

    const whatsappUrl = buildEstadlyWhatsAppUrl();

    return (
        <section
            ref={sectionRef}
            aria-labelledby="categories-heading"
            className="mx-auto mt-24 w-full max-w-6xl px-4 pb-8 md:px-6"
        >
            <div
                ref={cardRef}
                className="rounded-[42px] border border-white bg-shell/95 p-10 shadow-estadly backdrop-blur md:p-14"
            >
                <div
                    ref={headerRef}
                    className="flex flex-wrap items-start justify-between gap-6 pb-12"
                >
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-ocean-deep/60">
                            Categories
                        </p>
                        <h2
                            id="categories-heading"
                            className="mt-2 font-display text-3xl text-ocean-deep"
                        >
                            Follow the tides of flavor
                        </h2>
                    </div>
                    <p className="max-w-xl text-base leading-relaxed text-ocean/75">
                        From charcoal grills kissed by sea spray to shimmering shrimp pans and
                        gentle soups — skim what your table is craving, then leap into a full menu
                        instantly.
                    </p>
                </div>

                <div ref={tagsRef} className="flex flex-wrap gap-3 md:gap-4">
                    {FOOD_CATEGORIES.map((category) => (
                        <Link
                            key={category}
                            href={`/restaurants?type=${encodeURIComponent(category)}`}
                            scroll={false}
                            className="group inline-flex items-center gap-3 rounded-[22px] border border-transparent bg-white/90 px-5 py-4 text-[15px] font-semibold text-ocean-deep shadow-soft transition hover:-translate-y-0.5 hover:border-turquoise/40 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                        >
                            <span
                                aria-hidden
                                className="text-xl text-turquoise opacity-85 group-hover:opacity-100"
                            >
                                ✦
                            </span>
                            <span>{category}</span>
                        </Link>
                    ))}
                </div>

                <div
                    ref={ctaRef}
                    className="mt-12 rounded-[34px] border border-white bg-linear-to-r from-white to-sand/90 p-8 md:flex md:items-center md:justify-between md:p-11"
                >
                    <div>
                        <p className="text-xs uppercase tracking-[0.32em] text-ocean/60">
                            Ready when you are
                        </p>
                        <p className="mt-4 max-w-xl text-lg font-medium text-ocean-deep">
                            Every restaurant keeps its menu current for ESTADLY explorers — tap order,
                            land in WhatsApp, we carry the preamble for you.
                        </p>
                    </div>
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-6 inline-flex min-h-12.5 w-full shrink-0 items-center justify-center rounded-full bg-ocean-deep px-7 text-[15px] font-semibold text-shell shadow-soft transition hover:bg-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise md:ml-12 md:mt-0 md:w-auto"
                    >
                        Open the atlas
                    </a>
                </div>
            </div>
        </section>
    );
}
