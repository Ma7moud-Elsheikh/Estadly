'use client';

import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { useRef } from 'react';
import type { Restaurant } from '@/data/restaurants';

type Props = {
    restaurant: Restaurant;
    priority?: boolean;
};

export function RestaurantCard({ restaurant, priority }: Props) {
    const cardRef = useRef<HTMLElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    function onMouseMove(e: React.MouseEvent<HTMLElement>) {
        const card = cardRef.current;
        const glow = glowRef.current;
        if (!card || !glow) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotateY = ((x - cx) / cx) * 5;
        const rotateX = -((y - cy) / cy) * 5;

        gsap.to(card, {
            rotateX,
            rotateY,
            duration: 0.4,
            ease: 'power2.out',
            transformPerspective: 900
        });

        /* glow follows cursor */
        gsap.to(glow, {
            x: x - 80,
            y: y - 80,
            opacity: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    }

    function onMouseLeave() {
        const card = cardRef.current;
        const glow = glowRef.current;
        if (!card || !glow) return;

        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.6)',
            transformPerspective: 900
        });

        gsap.to(glow, {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out'
        });
    }

    function onMouseEnter() {
        gsap.to(imageRef.current, {
            scale: 1.06,
            duration: 0.6,
            ease: 'power2.out'
        });
    }

    function onMouseLeaveImage() {
        gsap.to(imageRef.current, {
            scale: 1,
            duration: 0.5,
            ease: 'power2.inOut'
        });
    }

    return (
        <article
            ref={cardRef}
            data-estadly-stagger-item
            onMouseMove={onMouseMove}
            onMouseLeave={() => { onMouseLeave(); onMouseLeaveImage(); }}
            onMouseEnter={onMouseEnter}
            className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/70 bg-shell/95 shadow-soft will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
        >
            {/* Cursor glow */}
            <div
                ref={glowRef}
                aria-hidden
                className="pointer-events-none absolute size-40 rounded-full bg-turquoise/20 blur-2xl opacity-0"
                style={{ zIndex: 0 }}
            />

            {/* Image */}
            <Link
                href={`/restaurants/${restaurant.id}`}
                aria-label={`View ${restaurant.name} menu`}
                className="relative block aspect-16/11 overflow-hidden focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2 ring-offset-shell"
            >
                <div ref={imageRef} className="absolute inset-0 will-change-transform">
                    <Image
                        src={restaurant.coverImage}
                        alt={`${restaurant.name} — seafood restaurant in ${restaurant.city}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        priority={priority}
                    />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ocean-deep/55 via-transparent to-transparent" />

                <div className="absolute left-5 top-5">
                    <span className="inline-flex items-center rounded-full bg-white/90 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ocean-deep shadow-soft backdrop-blur">
                        {restaurant.city}
                    </span>
                </div>
            </Link>

            {/* Content */}
            <div className="relative z-10 flex flex-1 flex-col px-7 pb-7 pt-6">
                <div className="flex flex-wrap gap-2">
                    {restaurant.cuisineTags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-ocean/90 ring-1 ring-ocean/10"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <h2 className="mt-5 font-display text-2xl text-ocean-deep">
                    <Link
                        href={`/restaurants/${restaurant.id}`}
                        className="transition-colors hover:text-ocean focus-visible:text-ocean focus-visible:outline-none"
                    >
                        {restaurant.name}
                    </Link>
                </h2>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ocean/80">
                    {restaurant.shortDescription}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                    <Link
                        href={`/restaurants/${restaurant.id}`}
                        className="inline-flex flex-1 min-w-40 items-center justify-center rounded-full bg-ocean-deep px-5 py-3 text-center text-sm font-semibold text-shell shadow-soft transition hover:bg-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2"
                        tabIndex={-1}
                        aria-hidden
                    >
                        View menu
                    </Link>
                </div>
            </div>
        </article>
    );
}
