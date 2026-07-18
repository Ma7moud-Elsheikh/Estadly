'use client';

import type { GalleryImage } from '@/data/restaurants';
import gsap from 'gsap';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type Tab = 'all' | 'place' | 'dish' | 'menu';

const TABS: { id: Tab; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'place', label: '🏠 Place' },
    { id: 'dish', label: '🍽️ Dishes' },
    { id: 'menu', label: '📋 Menu' }
];

type Props = {
    images: GalleryImage[];
    restaurantName: string;
};

export function RestaurantGallery({ images, restaurantName }: Props) {
    const [activeTab, setActiveTab] = useState<Tab>('all');
    const [lightbox, setLightbox] = useState<GalleryImage | null>(null);
    const isMountedRef = useRef(false);
    const gridRef = useRef<HTMLDivElement>(null);
    const tabsRef = useRef<HTMLDivElement>(null);
    const indicatorRef = useRef<HTMLSpanElement>(null);
    const lightboxRef = useRef<HTMLDivElement>(null);
    const lightboxImgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        isMountedRef.current = true;
        return () => {
            isMountedRef.current = false;
        };
    }, []);

    const filtered =
        activeTab === 'all' ? images : images.filter((img) => img.category === activeTab);

    /* ── Tab indicator slide ── */
    function switchTab(tab: Tab) {
        if (tab === activeTab) return;

        const tabsEl = tabsRef.current;
        const indicator = indicatorRef.current;
        if (!tabsEl || !indicator) {
            setActiveTab(tab);
            return;
        }

        const btn = tabsEl.querySelector<HTMLButtonElement>(`[data-tab="${tab}"]`);
        if (!btn) {
            setActiveTab(tab);
            return;
        }

        const tabsRect = tabsEl.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();

        gsap.to(indicator, {
            x: btnRect.left - tabsRect.left,
            width: btnRect.width,
            duration: 0.35,
            ease: 'power2.inOut'
        });

        setActiveTab(tab);
    }

    /* ── Grid items animate on tab change ── */
    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const items = grid.querySelectorAll<HTMLElement>('[data-gallery-item]');
        if (!items.length) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        gsap.fromTo(
            items,
            { opacity: 0, scale: 0.92, y: 24 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.5,
                ease: 'power3.out',
                stagger: { amount: 0.3 }
            }
        );
    }, [activeTab]);

    /* ── Init tab indicator position ── */
    useEffect(() => {
        const tabsEl = tabsRef.current;
        const indicator = indicatorRef.current;
        if (!tabsEl || !indicator || !isMountedRef.current) return;

        const firstBtn = tabsEl.querySelector<HTMLButtonElement>('[data-tab="all"]');
        if (!firstBtn) return;

        gsap.set(indicator, {
            x: 0,
            width: firstBtn.offsetWidth
        });
    }, []);

    /* ── Lightbox open ── */
    function openLightbox(img: GalleryImage) {
        setLightbox(img);
        const box = lightboxRef.current;
        const imgEl = lightboxImgRef.current;
        if (!box || !imgEl) return;

        gsap.set(box, { display: 'flex' });
        gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
        gsap.fromTo(
            imgEl,
            { scale: 0.88, opacity: 0, y: 24 },
            { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
        );
    }

    /* ── Lightbox close ── */
    function closeLightbox() {
        const box = lightboxRef.current;
        if (!box) {
            setLightbox(null);
            return;
        }

        gsap.to(box, {
            opacity: 0,
            duration: 0.25,
            ease: 'power2.in',
            onComplete: () => {
                gsap.set(box, { display: 'none' });
                setLightbox(null);
                document.body.style.overflow = '';
            }
        });
    }

    /* ── Keyboard close ── */
    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (e.key === 'Escape' && lightbox) closeLightbox();
        }
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [lightbox]);

    useEffect(() => {
        document.body.style.overflow = lightbox ? 'hidden' : '';
    }, [lightbox]);

    return (
        <>
            <section
                aria-labelledby="gallery-heading"
                className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-6"
                data-estadly-reveal
            >
                {/* Header */}
                <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-turquoise">
                            Gallery
                        </p>
                        <h2
                            id="gallery-heading"
                            className="mt-2 font-display text-3xl text-ocean-deep"
                        >
                            Inside {restaurantName}
                        </h2>
                    </div>

                    {/* Tabs */}
                    <div
                        ref={tabsRef}
                        className="relative flex w-fit gap-1 rounded-2xl border border-white bg-white/70 p-1 shadow-soft backdrop-blur-sm"
                        role="tablist"
                        aria-label="Filter gallery"
                    >
                        {/* Sliding indicator */}
                        <span
                            ref={indicatorRef}
                            aria-hidden
                            className="absolute left-1 top-1 h-[calc(100%-8px)] rounded-xl bg-ocean-deep shadow-soft"
                            style={{ width: 0 }}
                        />

                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                data-tab={tab.id}
                                aria-selected={activeTab === tab.id}
                                onClick={() => switchTab(tab.id)}
                                className={`relative z-10 rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                                    activeTab === tab.id
                                        ? 'text-shell'
                                        : 'text-ocean/70 hover:text-ocean-deep'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Masonry grid */}
                <div ref={gridRef} className="columns-2 gap-4 md:columns-3 lg:columns-4">
                    {filtered.map((img, i) => (
                        <div
                            key={`${img.src}-${i}`}
                            data-gallery-item
                            className="group mb-4 break-inside-avoid cursor-zoom-in overflow-hidden rounded-2xl border border-white/60 shadow-soft"
                            onClick={() => openLightbox(img)}
                            role="button"
                            tabIndex={0}
                            aria-label={`View ${img.alt}`}
                            onKeyDown={(e) => e.key === 'Enter' && openLightbox(img)}
                        >
                            <div className="relative w-full overflow-hidden">
                                <Image
                                    src={img.src}
                                    alt={img.alt}
                                    width={400}
                                    height={300}
                                    className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                />
                                {/* Overlay on hover */}
                                <div className="absolute inset-0 flex items-end bg-linear-to-t from-ocean-deep/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <p className="p-3 text-xs font-semibold text-shell/90 line-clamp-2">
                                        {img.alt}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <p className="py-12 text-center text-sm text-ocean/60">
                        No images in this category yet.
                    </p>
                )}
            </section>

            {/* ── Lightbox ── */}
            <div
                ref={lightboxRef}
                role="dialog"
                aria-modal="true"
                aria-label="Image lightbox"
                className="fixed inset-0 z-50 hidden items-center justify-center bg-ocean-deep/95 backdrop-blur-md"
                style={{ display: 'none' }}
                onClick={closeLightbox}
            >
                {/* Close button */}
                <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-3 text-shell transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                >
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
                        <path
                            d="M6 18L18 6M6 6l12 12"
                            stroke="currentColor"
                            strokeWidth={1.85}
                            strokeLinecap="round"
                        />
                    </svg>
                </button>

                {lightbox && (
                    <div
                        ref={lightboxImgRef}
                        className="relative mx-4 max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-3xl shadow-estadly"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={lightbox.src}
                            alt={lightbox.alt}
                            width={1200}
                            height={800}
                            className="h-full max-h-[85vh] w-full object-contain"
                            sizes="(max-width: 1024px) 100vw, 80vw"
                            priority
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-6 py-5">
                            <p className="text-sm font-semibold text-shell">{lightbox.alt}</p>
                            <span className="mt-1 inline-block rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-seafoam/90">
                                {lightbox.category}
                            </span>
                        </div>
                    </div>
                )}

                {/* Decorative blobs */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-turquoise/10 blur-[80px]"
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute -bottom-20 -left-20 size-72 rounded-full bg-ocean/20 blur-[80px]"
                />
            </div>
        </>
    );
}
