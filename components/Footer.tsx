'use client';

import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, useEffect, useState } from 'react';
import { buildEstadlyWhatsAppUrl } from '@/lib/whatsapp';

/* Prevent GSAP from running during hydration */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

gsap.registerPlugin(ScrollTrigger);

const YEAR = new Date().getFullYear();

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/restaurants', label: 'Restaurants' },
    { href: '/about', label: 'About ESTADLY' }
] as const;

export function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const col1Ref = useRef<HTMLDivElement>(null);
    const col2Ref = useRef<HTMLDivElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);
    const mountedRef = useRef(false);

    /* Ensure GSAP only runs after hydration is complete */
    useEffect(() => {
        mountedRef.current = true;
    }, []);

    useIsomorphicLayoutEffect(() => {
        if (!mountedRef.current) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (!footerRef.current) return;

        const ctx = gsap.context(() => {
            /* Columns slide up on scroll */
            gsap.fromTo(
                [col1Ref.current, col2Ref.current],
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.85,
                    ease: 'power3.out',
                    stagger: 0.15,
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: 'top 92%'
                    }
                }
            );

            /* Bottom bar fade */
            gsap.fromTo(
                bottomRef.current,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 0.7,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: bottomRef.current,
                        start: 'top 98%'
                    }
                }
            );
        }, footerRef.current);

        return () => ctx.revert();
    }, []);

    const whatsappUrl = buildEstadlyWhatsAppUrl();

    return (
        <footer
            ref={footerRef}
            className="mt-12 border-t border-white/60 bg-ocean-deep/95 text-shell md:mt-16"
        >
            <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.35fr_minmax(0,1fr)] md:gap-14 md:px-6 lg:gap-20">
                {/* Column 1 — Brand */}
                <div ref={col1Ref} className="space-y-5">
                    <Link
                        href="/"
                        className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                        aria-label="ESTADLY home"
                    >
                        <div className="relative size-16 overflow-hidden rounded-xl transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                            <Image
                                src="/images/logo/newLogo-v1.png"
                                alt="ESTADLY Logo"
                                fill
                                className="object-contain"
                                sizes="64px"
                            />
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="font-display text-xl font-semibold tracking-tight text-turquoise">
                                ESTADLY
                            </span>
                            <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-seafoam/80">
                                Seafood discovery
                            </span>
                        </div>
                    </Link>

                    <p className="max-w-md text-sm leading-relaxed text-white/70">
                        A calm way to browse Egypt&apos;s coastline flavors — curated kitchens,
                        luminous plates, one-tap WhatsApp ordering. Built for MVP discovery today,
                        ready for data tomorrow.
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                        <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-seafoam/80">
                            No accounts
                        </span>
                        <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-seafoam/80">
                            Always fresh-facing
                        </span>
                        <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-seafoam/80">
                            WhatsApp ordering
                        </span>
                    </div>
                </div>

                {/* Column 2 — Links + Order */}
                <div ref={col2Ref} className="grid gap-8 sm:grid-cols-2">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-seafoam/80">
                            Explore
                        </p>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            {NAV_LINKS.map(({ href, label }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className="group inline-flex items-center gap-2 text-white/65 transition-colors hover:text-white"
                                    >
                                        <span className="h-px w-0 bg-turquoise transition-all duration-300 group-hover:w-4" />
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-seafoam/80">
                            Order line
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-white/65">
                            Tap &quot;Order now&quot; on any menu to reach the restaurant directly
                            via WhatsApp.
                        </p>
                        <a
                            href={whatsappUrl}
                            className="mt-5 inline-flex items-center gap-2 rounded-full bg-turquoise px-5 py-2.5 text-sm font-semibold text-ocean-deep shadow-soft transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shell"
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div ref={bottomRef} className="border-t border-white/10 py-6 text-xs text-white/45">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 md:px-6">
                    <p>© {YEAR} ESTADLY — All rights reserved</p>
                    <p>
                        Designed by{' '}
                        <a
                            href="https://mahmoud-elsheikh.vercel.app/"
                            target="_blank"
                            rel="noreferrer noopener"
                            className="text-white/60 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-turquoise"
                        >
                            Mahmoud Elsheikh
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
