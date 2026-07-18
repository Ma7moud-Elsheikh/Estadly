'use client';

import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useLayoutEffect, useRef, useEffect, useState } from 'react';
import { buildEstadlyWhatsAppUrl } from '@/lib/whatsapp';

/* Prevent GSAP from running during hydration */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

gsap.registerPlugin(ScrollTrigger, SplitText);

export function HeroSection({ bannerSrc }: { bannerSrc: string }) {
    const sectionRef = useRef<HTMLElement>(null);
    const parallaxRef = useRef<HTMLDivElement>(null);
    const headlineRef = useRef<HTMLHeadingElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);
    const labelRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const asideRef = useRef<HTMLElement>(null);
    const mountedRef = useRef(false);

    /* Ensure GSAP only runs after hydration is complete */
    useIsomorphicLayoutEffect(() => {
        mountedRef.current = true;
    }, []);

    useIsomorphicLayoutEffect(() => {
        if (!mountedRef.current) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const section = sectionRef.current;
        const layer = parallaxRef.current;
        if (!section || !layer) return;

        /* ── Parallax ── */
        const parallax = gsap.to(layer, {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom top',
                scrub: 1.2
            }
        });

        if (reduced)
            return () => {
                parallax.scrollTrigger?.kill();
                parallax.kill();
            };

        /* ── Headline SplitText ── */
        const split = new SplitText(headlineRef.current, { type: 'lines' });
        gsap.set(split.lines, { overflow: 'hidden' });

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            /* label fade down */
            tl.fromTo(labelRef.current, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.6 })
                /* headline lines slide up */
                .fromTo(
                    split.lines,
                    { yPercent: 110, opacity: 0 },
                    { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
                    '-=0.3'
                )
                /* sub fade */
                .fromTo(
                    subRef.current,
                    { opacity: 0, y: 18 },
                    { opacity: 1, y: 0, duration: 0.7 },
                    '-=0.4'
                )
                /* CTA buttons pop in */
                .fromTo(
                    ctaRef.current!.children,
                    { opacity: 0, y: 22, scale: 0.96 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.08 },
                    '-=0.35'
                )
                /* aside card slide in from right */
                .fromTo(
                    asideRef.current,
                    { opacity: 0, x: 48, scale: 0.97 },
                    { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: 'power2.out' },
                    '-=0.7'
                );
        }, section);

        return () => {
            ctx.revert();
            split.revert();
            parallax.scrollTrigger?.kill();
            parallax.kill();
        };
    }, [bannerSrc]);

    const whatsappUrl = buildEstadlyWhatsAppUrl('Hello, I would like to order via ESTADLY');

    return (
        <section
            ref={sectionRef}
            aria-label="ESTADLY hero — seafood discovery across Egypt"
            className="relative isolate min-h-[min(620px,calc(100svh-4rem))] overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 -z-10">
                <div
                    ref={parallaxRef}
                    className="absolute inset-[-10%] -z-10 will-change-transform"
                >
                    <Image
                        src={bannerSrc}
                        alt="Curated seafood dishes across Egypt — ESTADLY"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                    />
                </div>
                <div className="absolute inset-0 bg-linear-to-br from-ocean-deep/94 via-ocean/75 to-transparent" />
            </div>

            {/* Content */}
            <div className="mx-auto flex min-h-[min(620px,calc(100svh-4rem))] w-full max-w-6xl flex-col justify-center gap-10 px-4 py-20 md:flex-row md:items-center md:gap-14 md:px-6 lg:py-26">
                <div className="max-w-xl text-shell">
                    <p
                        ref={labelRef}
                        className="text-xs font-semibold uppercase tracking-[0.42em] text-seafoam/90"
                    >
                        ESTADLY concierge
                    </p>
                    <h1
                        ref={headlineRef}
                        className="mt-4 font-display text-4xl leading-tight md:text-[3.05rem]"
                    >
                        Seafood discovery from Cairo to sandy coastlines — menus, moods, and
                        WhatsApp-ready orders.
                    </h1>
                    <p ref={subRef} className="mt-6 text-lg leading-relaxed text-white/80">
                        A premium shoreside directory for grills, buttery shrimp pans, and mixed
                        seaworthy platters curated with calm typography and tidal color.
                    </p>
                    <div
                        ref={ctaRef}
                        className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                    >
                        <Link
                            href="/restaurants"
                            className="inline-flex min-h-13 items-center justify-center rounded-full bg-shell px-7 text-base font-semibold text-ocean-deep shadow-estadly transition hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                        >
                            Browse restaurants
                        </Link>
                        <Link
                            href="/about"
                            className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/50 px-7 text-base font-semibold text-shell transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                        >
                            How ESTADLY flows
                        </Link>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex min-h-13 items-center justify-center rounded-full bg-turquoise px-7 text-base font-semibold text-ocean-deep shadow-soft transition hover:brightness-[1.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shell"
                        >
                            Order via WhatsApp
                        </a>
                    </div>
                </div>

                {/* Aside card */}
                <aside
                    ref={asideRef}
                    className="relative hidden w-90 flex-none md:block lg:w-97.5"
                    aria-label="Tonight's curated seafood selection"
                >
                    <div className="rounded-[38px] border border-white/20 bg-shell/92 p-2.5 shadow-estadly backdrop-blur-md">
                        <div className="relative aspect-square overflow-hidden rounded-[30px]">
                            <Image
                                src="/images/restaurants/hero-coastal.jpg"
                                alt="Tonight's curated seafood selection at ESTADLY"
                                fill
                                className="object-cover"
                                sizes="390px"
                            />
                        </div>
                        <div className="space-y-1 px-4 py-6 text-ocean-deep">
                            <p className="font-display text-3xl tracking-tight">Tonight</p>
                            <p className="text-sm text-ocean/75">
                                Curated tastings · Menus synced · Ready for concierge ordering on
                                WhatsApp
                            </p>
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
}
