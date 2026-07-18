'use client';

import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, useEffect, useState } from 'react';
import type { MenuSectionData } from '@/data/restaurants';

/* Prevent GSAP from running during hydration */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

gsap.registerPlugin(ScrollTrigger);

type Props = {
    section: MenuSectionData;
};

export function MenuSection({ section }: Props) {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const mountedRef = useRef(false);

    /* Ensure GSAP only runs after hydration is complete */
    useEffect(() => {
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
                { opacity: 0, y: 24 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: headerRef.current,
                        start: 'top 88%'
                    }
                }
            );

            /* Menu items stagger */
            const items = listRef.current?.querySelectorAll<HTMLElement>('li');
            if (items?.length) {
                gsap.fromTo(
                    items,
                    { opacity: 0, x: -24, scale: 0.98 },
                    {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        duration: 0.6,
                        ease: 'power2.out',
                        stagger: { amount: 0.4 },
                        scrollTrigger: {
                            trigger: listRef.current,
                            start: 'top 88%'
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
            aria-labelledby={`section-${section.id}`}
            className="rounded-3xl border border-white/80 bg-shell/92 p-6 shadow-soft backdrop-blur-sm md:p-8 lg:p-10"
        >
            <div
                ref={headerRef}
                className="flex flex-wrap items-end justify-between gap-4 pb-8"
            >
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-turquoise">
                        curated
                    </p>
                    <h2
                        id={`section-${section.id}`}
                        className="mt-3 font-display text-3xl text-ocean-deep"
                    >
                        {section.title}
                    </h2>
                </div>
                <span className="rounded-full bg-white px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ocean-deep/70 ring-1 ring-ocean/10">
                    Served fresh · prices in EGP
                </span>
            </div>

            <ul ref={listRef} className="space-y-4">
                {section.items.map((item) => (
                    <li key={item.id}>
                        <MenuItemRow item={item} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

/* ── Menu item row with hover effect ── */
function MenuItemRow({ item }: { item: MenuSectionData['items'][number] }) {
    const rowRef = useRef<HTMLDivElement>(null);

    function onMouseEnter() {
        gsap.to(rowRef.current, {
            x: 6,
            backgroundColor: 'rgba(255,255,255,1)',
            boxShadow: '0 8px 24px rgba(9,71,84,0.10)',
            duration: 0.3,
            ease: 'power2.out'
        });
    }

    function onMouseLeave() {
        gsap.to(rowRef.current, {
            x: 0,
            backgroundColor: 'rgba(255,255,255,0.8)',
            boxShadow: '0 2px 8px rgba(9,71,84,0.04)',
            duration: 0.4,
            ease: 'power2.inOut'
        });
    }

    return (
        <div
            ref={rowRef}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className="flex gap-5 rounded-[20px] border border-white bg-white/80 p-4 will-change-transform md:p-5"
        >
            {item.image && (
                <div className="relative hidden size-30 shrink-0 overflow-hidden rounded-2xl sm:block">
                    <Image
                        src={item.image}
                        alt={`${item.name} — EGP ${item.priceEgp}`}
                        fill
                        className="object-cover"
                        sizes="120px"
                    />
                </div>
            )}

            <div className="flex min-w-0 flex-1 flex-col gap-2">
                <p className="text-base font-semibold text-ocean-deep">
                    {item.name}
                </p>

                <p className="text-sm font-semibold text-turquoise">
                    EGP&nbsp;
    {new Intl.NumberFormat('en-US').format(item.priceEgp)}

                </p>

                {item.image && (
                    <div className="relative mt-3 block aspect-video w-full overflow-hidden rounded-2xl sm:hidden">
                        <Image
                            src={item.image}
                            alt={`${item.name} — EGP ${item.priceEgp}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 100vw, 120px"
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
