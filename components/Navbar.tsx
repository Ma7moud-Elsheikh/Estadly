'use client';

import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { type FormEvent, type SVGProps, useEffect, useId, useRef, useState, useLayoutEffect } from 'react';
import { buildEstadlyWhatsAppUrl } from '@/lib/whatsapp';

/* Prevent GSAP from running during hydration */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/restaurants', label: 'Restaurants' },
    { href: '/about', label: 'About' }
] as const;

function SearchIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path
                d="M15.7138 14.9523 20.0694 19.3715M17.9565 11.0874C17.9565 15.0695 14.7835 18.2975 10.8944 18.2975 7.00528 18.2975 3.83228 15.0695 3.83228 11.0874 3.83228 7.10523 7.00528 3.87732 10.8944 3.87732 14.7835 3.87732 17.9565 7.10523 17.9565 11.0874Z"
                stroke="currentColor"
                strokeWidth={1.7}
                strokeLinecap="round"
            />
        </svg>
    );
}

function CloseIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="none" {...props}>
            <path
                d="M6 18L18 6M6 6l12 12"
                stroke="currentColor"
                strokeWidth={1.85}
                strokeLinecap="round"
            />
        </svg>
    );
}

function MenuIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" fill="none" {...props}>
            <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth={1.85}
                strokeLinecap="round"
            />
        </svg>
    );
}

export function Navbar() {
    const [open, setOpen] = useState(false);
    const searchId = useId();
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const headerRef = useRef<HTMLElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const overlayLinksRef = useRef<HTMLUListElement>(null);
    const desktopSearchRef = useRef<HTMLInputElement>(null);
    const mobileSearchRef = useRef<HTMLInputElement>(null);

    /* ── Hide / show on scroll ── */
    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const header = headerRef.current;
        if (!header) return;

        let lastY = window.scrollY;
        let hidden = false;
        const THRESHOLD = 80;

        function onScroll() {
            const currentY = window.scrollY;
            const diff = currentY - lastY;

            if (currentY < THRESHOLD) {
                /* always show near the top */
                if (hidden) {
                    gsap.to(header, { yPercent: 0, duration: 0.45, ease: 'power3.out' });
                    hidden = false;
                }
            } else if (diff > 6 && !hidden) {
                /* scrolling down → hide */
                gsap.to(header, { yPercent: -110, duration: 0.4, ease: 'power3.in' });
                hidden = true;
                /* close mobile menu if open */
                if (open) closeMobileMenu();
            } else if (diff < -6 && hidden) {
                /* scrolling up → show */
                gsap.to(header, { yPercent: 0, duration: 0.5, ease: 'power3.out' });
                hidden = false;
            }

            lastY = currentY;
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [open]);

    /* ── Close overlay on route change ── */
    useEffect(() => {
        closeMobileMenu();
    }, [pathname]);

    /* ── Lock body scroll when overlay is open ── */
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    function openMobileMenu() {
        setOpen(true);
        const overlay = overlayRef.current;
        const links = overlayLinksRef.current?.children;
        if (!overlay || !links) return;

        gsap.set(overlay, { display: 'flex' });
        gsap.fromTo(
            overlay,
            { opacity: 0, backdropFilter: 'blur(0px)' },
            { opacity: 1, backdropFilter: 'blur(20px)', duration: 0.4, ease: 'power2.out' }
        );
        gsap.fromTo(
            links,
            { opacity: 0, y: 32, scale: 0.96 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.5,
                ease: 'power3.out',
                stagger: 0.07,
                delay: 0.1
            }
        );
    }

    function closeMobileMenu() {
        const overlay = overlayRef.current;
        if (!overlay) { setOpen(false); return; }

        gsap.to(overlay, {
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                gsap.set(overlay, { display: 'none' });
                setOpen(false);
            }
        });
    }

    function mergeSearch(trimmed: string) {
        const params = new URLSearchParams(
            pathname.startsWith('/restaurants') ? searchParams.toString() : ''
        );
        if (trimmed) params.set('search', trimmed);
        else params.delete('search');
        router.push(`/restaurants${params.toString() ? `?${params}` : ''}`);
    }

    function submitSearch(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const val = desktopSearchRef.current?.value ?? mobileSearchRef.current?.value ?? '';
        mergeSearch(val.trim());
        closeMobileMenu();
        if (desktopSearchRef.current) desktopSearchRef.current.value = '';
        if (mobileSearchRef.current) mobileSearchRef.current.value = '';
    }

    const whatsappUrl = buildEstadlyWhatsAppUrl();

    return (
        <>
            <header
                ref={headerRef}
                className="sticky top-0 z-50 border-b border-white/50 bg-shell/85 shadow-soft backdrop-blur-xl transition-shadow supports-backdrop-filter:bg-shell/72 will-change-transform"
            >
                <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 md:gap-8 md:px-6 lg:py-4">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="group flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2"
                        aria-label="ESTADLY home"
                    >
                        <div className="relative size-14 overflow-hidden transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                            <Image
                                src="/images/logo/newLogo-v1.png"
                                alt="ESTADLY Logo"
                                fill
                                priority
                                className="object-contain"
                                sizes="56px"
                            />
                        </div>
                        <span className="hidden flex-col leading-none sm:flex">
                            <span className="font-display text-xl font-semibold tracking-tight text-ocean-deep">
                                ESTADLY
                            </span>
                            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ocean/70">
                                Seafood discovery
                            </span>
                        </span>
                    </Link>

                    {/* Desktop nav */}
                    <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
                        {NAV_LINKS.map(({ href, label }) => {
                            const active =
                                href === '/'
                                    ? pathname === '/'
                                    : pathname === href || pathname.startsWith(`${href}/`);
                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                                        active
                                            ? 'bg-white text-ocean-deep shadow-soft'
                                            : 'text-ocean/80 hover:bg-white/60 hover:text-ocean-deep'
                                    }`}
                                >
                                    {label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop search */}
                    <form
                        onSubmit={submitSearch}
                        className="hidden min-w-50 max-w-xs flex-1 lg:block"
                        role="search"
                    >
                        <label htmlFor={searchId} className="sr-only">
                            Search restaurants
                        </label>
                        <div className="relative">
                            <SearchIcon
                                aria-hidden
                                className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-ocean/50"
                            />
                            <input
                                id={searchId}
                                ref={desktopSearchRef}
                                type="search"
                                placeholder="Find a restaurant..."
                                autoComplete="off"
                                className="w-full rounded-full border border-white/70 bg-white/80 py-3 pl-12 pr-4 text-sm font-medium text-ocean-deep shadow-soft placeholder:text-ocean/45 transition-all focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                            />
                        </div>
                    </form>

                    {/* Right side actions */}
                    <div className="flex items-center gap-2">
<a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="hidden items-center gap-2 rounded-full bg-turquoise px-4 py-2 text-sm font-semibold text-ocean-deep shadow-soft transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-deep sm:flex"
                        >
                            <span>Order</span>
                        </a>

                        {/* Mobile burger */}
                        <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-full bg-ocean-deep p-2.5 text-shell shadow-soft transition hover:bg-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2 md:hidden"
                            aria-expanded={open}
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            onClick={() => open ? closeMobileMenu() : openMobileMenu()}
                        >
                            {open ? (
                                <CloseIcon className="size-5.5" aria-hidden />
                            ) : (
                                <MenuIcon className="size-5.5" aria-hidden />
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* ── Full screen overlay ── */}
            <div
                ref={overlayRef}
                aria-modal="true"
                role="dialog"
                aria-label="Navigation menu"
                className="fixed inset-0 z-40 hidden flex-col items-center justify-center bg-ocean-deep/95"
                style={{ display: 'none' }}
            >
                {/* Close button */}
                <button
                    type="button"
                    onClick={closeMobileMenu}
                    aria-label="Close menu"
                    className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-shell transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                >
                    <CloseIcon className="size-6" aria-hidden />
                </button>

                {/* Logo in overlay */}
                <div className="mb-12 flex items-center gap-3">
                    <div className="relative size-14 overflow-hidden">
                        <Image
                            src="/images/logo/logo.png"
                            alt="ESTADLY"
                            fill
                            className="object-contain brightness-0 invert"
                            sizes="56px"
                        />
                    </div>
                    <span className="font-display text-2xl font-semibold tracking-tight text-shell">
                        ESTADLY
                    </span>
                </div>

                {/* Nav links */}
                <ul ref={overlayLinksRef} className="flex flex-col items-center gap-2">
                    {NAV_LINKS.map(({ href, label }) => {
                        const active =
                            href === '/'
                                ? pathname === '/'
                                : pathname === href || pathname.startsWith(`${href}/`);
                        return (
                            <li key={href}>
                                <Link
                                    href={href}
                                    onClick={closeMobileMenu}
                                    className={`block rounded-2xl px-10 py-4 text-center text-2xl font-display font-semibold transition-colors ${
                                        active
                                            ? 'text-turquoise'
                                            : 'text-shell/80 hover:text-shell'
                                    }`}
                                >
                                    {label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* Search in overlay */}
                <form
                    onSubmit={submitSearch}
                    role="search"
                    className="mt-10 w-full max-w-xs px-6"
                >
                    <label htmlFor={`${searchId}-mobile`} className="sr-only">
                        Search restaurants
                    </label>
                    <div className="relative">
                        <SearchIcon
                            aria-hidden
                            className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-white/40"
                        />
                        <input
                            id={`${searchId}-mobile`}
                            ref={mobileSearchRef}
                            type="search"
                            placeholder="Search restaurants..."
                            autoComplete="off"
                            className="w-full rounded-full border border-white/20 bg-white/10 py-3 pl-12 pr-4 text-sm font-medium text-shell placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                        />
                    </div>
                </form>

                {/* WhatsApp CTA */}
<a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-turquoise px-8 py-3.5 text-base font-semibold text-ocean-deep shadow-soft transition hover:brightness-105"
                >
                    Order via WhatsApp
                </a>

                {/* Decorative blobs */}
                <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-turquoise/10 blur-[80px]" />
                <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-20 size-72 rounded-full bg-ocean/30 blur-[80px]" />
            </div>
        </>
    );
}

export function NavbarSkeleton() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/50 bg-shell/85 backdrop-blur-xl">
            <div className="mx-auto flex h-17 max-w-6xl items-center px-4 md:h-19 md:px-6" />
        </header>
    );
}
