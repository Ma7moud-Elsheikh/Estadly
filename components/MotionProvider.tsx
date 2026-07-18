'use client';

import { usePathname } from 'next/navigation';
import { ReactNode, useEffect, useRef } from 'react';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, TextPlugin, useGSAP);

type Props = {
    children: ReactNode;
};

const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function MotionProvider({ children }: Props) {
    const scope = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const isMountedRef = useRef(false);

    useEffect(() => {
        isMountedRef.current = true;
        return () => {
            isMountedRef.current = false;
        };
    }, []);

    /* -------------------- Lenis -------------------- */

    useEffect(() => {
        if (!isMountedRef.current || prefersReducedMotion()) return;

        const lenis = new Lenis({
            autoRaf: true,
            lerp: 0.06,
            wheelMultiplier: 0.7,
            touchMultiplier: 0.85,
            smoothWheel: true
        });

        lenis.on('scroll', ScrollTrigger.update);

        return () => {
            lenis.destroy();
        };
    }, []);

    /* -------------------- GSAP -------------------- */

    useGSAP(
        () => {
            if (!isMountedRef.current || prefersReducedMotion()) return;

            const root = scope.current;
            if (!root) return;

            animate(
                root,
                '[data-estadly-reveal]',
                {
                    opacity: 0,
                    y: 50
                },
                {
                    duration: 0.9,
                    ease: 'power3.out',
                    start: 'top 88%'
                }
            );

            animate(
                root,
                '[data-estadly-fade-left]',
                {
                    opacity: 0,
                    x: -50
                },
                {
                    duration: 0.9,
                    ease: 'power3.out',
                    start: 'top 88%'
                }
            );

            animate(
                root,
                '[data-estadly-fade-right]',
                {
                    opacity: 0,
                    x: 50
                },
                {
                    duration: 0.9,
                    ease: 'power3.out',
                    start: 'top 88%'
                }
            );

            animate(
                root,
                '[data-estadly-scale]',
                {
                    opacity: 0,
                    scale: 0.93
                },
                {
                    duration: 0.8,
                    ease: 'power2.out',
                    start: 'top 90%'
                }
            );

            root.querySelectorAll<HTMLElement>('[data-estadly-line]').forEach((el) => {
                gsap.from(el, {
                    scaleX: 0,
                    transformOrigin: 'left center',
                    duration: 1,
                    ease: 'power3.inOut',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 90%'
                    }
                });
            });

            root.querySelectorAll<HTMLElement>('[data-estadly-stagger]').forEach((parent) => {
                const items = parent.querySelectorAll<HTMLElement>('[data-estadly-stagger-item]');

                if (!items.length) return;

                gsap.from(items, {
                    opacity: 0,
                    y: 40,
                    rotateX: 8,
                    scale: 0.96,
                    stagger: 0.12,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: parent,
                        start: 'top 86%'
                    }
                });
            });

            ScrollTrigger.refresh();
        },
        {
            scope,
            dependencies: [pathname],
            revertOnUpdate: true
        }
    );

    return <div ref={scope}>{children}</div>;
}

/* ------------------------------------------------ */

type Options = {
    duration: number;
    ease: string;
    start: string;
};

function animate(root: HTMLElement, selector: string, from: gsap.TweenVars, options: Options) {
    root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        gsap.from(el, {
            ...from,

            duration: options.duration,

            ease: options.ease,

            immediateRender: false,

            scrollTrigger: {
                trigger: el,
                start: options.start,
                toggleActions: 'play none none none'
            }
        });
    });
}
