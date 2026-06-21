"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export interface HeroImage {
  src: string;
  title: string;
  href: string;
}

const AUTOPLAY_MS = 3200;
/** How many cards on each side stay visible. */
const WINDOW = 2;

export function HeroCarousel({ images }: { images: HeroImage[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = images.length;
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reduced.current || n <= 1) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, n]);

  function offsetOf(i: number): number {
    let off = i - active;
    if (off > n / 2) off -= n;
    if (off < -n / 2) off += n;
    return off;
  }

  return (
    <div
      className="relative w-full select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Stage */}
      <div className="coverflow-stage relative mx-auto h-[300px] w-full sm:h-[380px] lg:h-[440px]">
        {/* Soft spotlight behind the active card */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[115%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(244,241,234,0.10),transparent)] blur-2xl" />

        {images.map((img, i) => {
          const offset = offsetOf(i);
          const abs = Math.abs(offset);
          const visible = abs <= WINDOW;
          const isActive = offset === 0;

          const rotateY = Math.max(-1, Math.min(1, -offset)) * 42;
          const translateX = offset * 58;
          const translateZ = -abs * 240;
          const scale = isActive ? 1 : 0.82;
          const opacity = visible ? (isActive ? 1 : 0.55) : 0;

          return (
            <div
              key={img.src}
              className="coverflow-card absolute left-1/2 top-1/2 h-[78%] w-[58%] sm:w-[42%] lg:w-[30%]"
              style={{
                transform: `translate(-50%, -50%) translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: 100 - abs,
                filter: isActive ? "none" : "brightness(0.6)",
                pointerEvents: visible ? "auto" : "none",
              }}
            >
              <CarouselCard img={img} active={isActive} onSelect={() => setActive(i)} />
            </div>
          );
        })}

        {/* Grounding shadow under the centre card */}
        <div className="pointer-events-none absolute bottom-[2%] left-1/2 z-0 h-8 w-[38%] -translate-x-1/2 rounded-[100%] bg-black/60 blur-2xl" />

        {/* Edge fades so cards melt into the hero background. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[120] w-16 bg-gradient-to-r from-carbon-950 to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[120] w-16 bg-gradient-to-l from-carbon-950 to-transparent sm:w-28" />
      </div>

      {/* Dots */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            aria-label={`Zu ${img.title}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === active
                ? "w-6 bg-accent"
                : "w-1.5 bg-carbon-600 hover:bg-ash-400",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function CarouselCard({
  img,
  active,
  onSelect,
}: {
  img: HeroImage;
  active: boolean;
  onSelect: () => void;
}) {
  const inner = (
    <>
      <Image
        src={img.src}
        alt={img.title}
        fill
        sizes="(max-width: 640px) 60vw, (max-width: 1024px) 42vw, 30vw"
        className="object-cover"
        priority={active}
      />
      {/* Glass: sheen + crisp border + soft inner highlight */}
      <span className="glass-sheen pointer-events-none absolute inset-0" />
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15" />
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

      {/* Caption only on the active card */}
      <span
        className={cn(
          "absolute inset-x-0 bottom-0 bg-gradient-to-t from-carbon-950/80 to-transparent p-4 text-sm font-medium text-white transition-opacity duration-500",
          active ? "opacity-100" : "opacity-0",
        )}
      >
        {img.title}
      </span>
    </>
  );

  const className =
    "relative block h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-carbon-800 shadow-2xl shadow-black/60";

  // The centered card links to its collection; side cards just re-center.
  return active ? (
    <Link href={img.href} className={className}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onSelect} className={className} tabIndex={-1}>
      {inner}
    </button>
  );
}
