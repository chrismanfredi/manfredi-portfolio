"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

const slides = [
  {
    src: "/hero-1.svg",
    alt: "Abstract blueprint background with layered gradients",
  },
  {
    src: "/hero-2.svg",
    alt: "Dynamic wave pattern inspired by ocean hues",
  },
  {
    src: "/hero-3.svg",
    alt: "Minimal geometric pattern with soft glow",
  },
];

const DRAG_THRESHOLD = 80;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);

  // Cycle slides automatically with a simple interval timer.
  useEffect(() => {
    if (isPointerDown) return;
    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, [activeIndex, isPointerDown]);

  const moveTo = (index: number) => {
    setDragOffset(0);
    setActiveIndex((index + slides.length) % slides.length);
  };

  const goNext = () => moveTo(activeIndex + 1);
  const goPrev = () => moveTo(activeIndex - 1);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    const interactiveAncestor = target?.closest(
      "button, a, input, textarea, select"
    );
    if (interactiveAncestor) {
      return;
    }

    setIsPointerDown(true);
    startXRef.current = event.clientX;
    pointerIdRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isPointerDown) return;
    setDragOffset(event.clientX - startXRef.current);
  };

  const endGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isPointerDown) return;

    const delta = event.clientX - startXRef.current;
    setIsPointerDown(false);
    setDragOffset(0);

    if (Math.abs(delta) > DRAG_THRESHOLD) {
      if (delta < 0) {
        goNext();
      } else {
        goPrev();
      }
    }

    if (pointerIdRef.current !== null) {
      try {
        event.currentTarget.releasePointerCapture(pointerIdRef.current);
      } catch {
        // Ignore errors if capture was already released.
      }
      pointerIdRef.current = null;
    }
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    endGesture(event);
  };

  const handlePointerCancel = (event: ReactPointerEvent<HTMLDivElement>) => {
    endGesture(event);
  };

  const transformValue = `translateX(calc(${
    activeIndex * -100
  }% + ${dragOffset}px))`;

  return (
    <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[var(--color-primary)] shadow-2xl shadow-black/40">
      <div
        className={`relative h-[90vh] min-h-[520px] select-none touch-pan-y ${
          isPointerDown ? "cursor-grabbing" : "cursor-grab"
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerCancel}
        onPointerCancel={handlePointerCancel}
        role="region"
        aria-label="Hero showcase"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="flex h-full w-full transition-transform duration-700 ease-out"
            style={{
              transform: transformValue,
              transitionDuration: isPointerDown ? "0ms" : undefined,
            }}
          >
            {slides.map((slide, index) => (
              <div key={slide.src} className="relative h-full min-w-full">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[var(--color-primary)]/60" />
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none relative z-10 flex h-full items-center justify-center px-6">
          <div className="max-w-3xl text-center pointer-events-auto">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--color-highlight)]">
              Developer | Designer | Collaborator
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-[var(--color-text-primary)] sm:text-5xl">
              Hi, I&apos;m Chris Manfredi - Developer &amp; Designer.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-text-secondary)] sm:mx-auto sm:text-lg">
              I craft thoughtful interfaces, performant web experiences, and
              accessible digital products for ambitious teams and growing
              brands.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/education"
                className="rounded-full bg-[var(--color-accent)] px-8 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-text-primary)] transition-all duration-300 hover:bg-[var(--color-highlight)] hover:text-[var(--color-primary)]"
              >
                View My Work
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-[var(--color-accent)] px-8 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)] transition-all duration-300 hover:border-[var(--color-highlight)] hover:text-[var(--color-highlight)]"
              >
                Let&apos;s Collaborate
              </Link>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex h-full items-center justify-between px-4 sm:px-8">
          <button
            type="button"
            onClick={goPrev}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-text-primary)] transition-all duration-300 hover:border-[var(--color-highlight)] hover:text-[var(--color-highlight)]"
            aria-label="View previous slide"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M15 6L9 12L15 18" />
            </svg>
            Prev
          </button>
          <button
            type="button"
            onClick={goNext}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-text-primary)] transition-all duration-300 hover:border-[var(--color-highlight)] hover:text-[var(--color-highlight)]"
            aria-label="View next slide"
          >
            Next
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M9 6L15 12L9 18" />
            </svg>
          </button>
        </div>

        <div className="pointer-events-auto absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => moveTo(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-[var(--color-highlight)]"
                  : "w-2.5 bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
