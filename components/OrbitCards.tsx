'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';

const CARDS = [
  { src: '/images/card-1.png', alt: 'Project card 1' },
  { src: '/images/card-2.png', alt: 'Project card 2' },
  { src: '/images/card-3.png', alt: 'Project card 3' },
  { src: '/images/card-4.png', alt: 'Project card 4' },
  { src: '/images/card-5.png', alt: 'Project card 5' },
  { src: '/images/card-6.png', alt: 'Project card 6' },
  { src: '/images/card-7.png', alt: 'Project card 7' },
  { src: '/images/card-8.png', alt: 'Project card 8' },
];

const ORBIT_DURATION = 50000; // ms for one full revolution
const CARD_W = 115;
const CARD_H = 155;

export default function OrbitCards() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const radiusRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number | null>(null);

  const computeRadius = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw <= 480) {
      radiusRef.current = {
        x: Math.min(vw * 0.33, 130),
        y: Math.min(vh * 0.25, 120),
      };
    } else if (vw <= 768) {
      radiusRef.current = {
        x: Math.min(vw * 0.37, 260),
        y: Math.min(vh * 0.26, 160),
      };
    } else if (vw <= 1024) {
      radiusRef.current = {
        x: Math.min(vw * 0.36, 360),
        y: Math.min(vh * 0.28, 190),
      };
    } else {
      radiusRef.current = {
        x: Math.min(vw * 0.34, 460),
        y: Math.min(vh * 0.30, 230),
      };
    }
  }, []);

  useEffect(() => {
    computeRadius();

    const handleResize = () => computeRadius();
    window.addEventListener('resize', handleResize, { passive: true });

    // ── Staggered flip timers ─────────────────────────────────────────────
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    const intervals: ReturnType<typeof setInterval>[] = [];

    innerRefs.current.forEach((inner, i) => {
      if (!inner) return;

      const flipDuration = 1150; // ms before removing class (750ms anim + ~400ms pause)
      const interval = 4200 + i * 350 + Math.random() * 2000;
      const initialDelay = i * 700 + Math.random() * 1000;

      const doFlip = () => {
        inner.classList.add('is-flipped');
        setTimeout(() => inner.classList.remove('is-flipped'), flipDuration);
      };

      const t = setTimeout(() => {
        doFlip();
        const id = setInterval(doFlip, interval);
        intervals.push(id);
      }, initialDelay);

      timeouts.push(t);
    });

    // ── Orbit rAF loop ────────────────────────────────────────────────────
    const tick = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const baseAngle = (elapsed / ORBIT_DURATION) * Math.PI * 2;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const angle = baseAngle + (i * Math.PI * 2) / CARDS.length;
        const { x: radX, y: radY } = radiusRef.current;
        const x = Math.cos(angle) * radX;
        const y = Math.sin(angle) * radY;
        card.style.transform = `translate(${x - CARD_W / 2}px, ${y - CARD_H / 2}px)`;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', handleResize);
      timeouts.forEach(clearTimeout);
      intervals.forEach(clearInterval);
      cancelAnimationFrame(rafRef.current);
    };
  }, [computeRadius]);

  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    >
      {/* Zero-size center-point from which cards orbit */}
      <div className="relative" style={{ width: 0, height: 0 }}>
        {CARDS.map((card, i) => (
          <div
            key={i}
            ref={(el) => { cardRefs.current[i] = el; }}
            className="absolute"
            style={{ width: CARD_W, height: CARD_H, top: 0, left: 0, willChange: 'transform' }}
          >
            <div
              ref={(el) => { innerRefs.current[i] = el; }}
              className="card-inner"
            >
              {/* Front face */}
              <div className="card-front">
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="115px"
                  className="object-cover"
                  priority={i < 2}
                />
              </div>
              {/* Back face (dark) */}
              <div className="card-back" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
