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

const ORBIT_DURATION = 80000; // ms for one full revolution — slower, lazier spin
const CARD_W = 110;
const CARD_H = 144;
const FLIP_CYCLE = 8000;    // ms for one full sequential cycle through all cards
const FLIP_DURATION = 1200; // ms the flip class stays on (matches CSS transition)

export default function OrbitCards() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const radiusRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number | null>(null);

  const computeRadius = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Perfect circle: x === y, capped by whichever axis is smaller
    let r: number;
    if (vw <= 480) {
      r = Math.min(vw * 0.57, vh * 0.525);
    } else if (vw <= 768) {
      r = Math.min(vw * 0.54, vh * 0.555);
    } else if (vw <= 1024) {
      r = Math.min(vw * 0.48, vh * 0.555);
    } else {
      r = Math.min(vw * 0.42, vh * 0.57);
    }
    radiusRef.current = { x: r, y: r };
  }, []);

  useEffect(() => {
    computeRadius();

    const handleResize = () => computeRadius();
    window.addEventListener('resize', handleResize, { passive: true });

    // ── Sequential flip: card 0 → 1 → 2 → … → 7, full cycle = FLIP_CYCLE ──
    const gap = FLIP_CYCLE / CARDS.length; // ms between each card's flip
    let currentCard = 0;

    const flipNext = () => {
      const inner = innerRefs.current[currentCard];
      if (inner) {
        inner.classList.add('is-flipped');
        setTimeout(() => inner.classList.remove('is-flipped'), FLIP_DURATION);
      }
      currentCard = (currentCard + 1) % CARDS.length;
    };

    const flipInterval = setInterval(flipNext, gap);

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
      clearInterval(flipInterval);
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
                  sizes="110px"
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
