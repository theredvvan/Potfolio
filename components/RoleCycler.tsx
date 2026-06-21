'use client';

import { useEffect, useState } from 'react';

const ROLES = ['Marketing Specialist', 'Graphic Designer'];

export default function RoleCycler() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="relative overflow-hidden mb-[18px]"
      style={{ height: '1.6em' }}
      aria-label={ROLES.join(' and ')}
    >
      {ROLES.map((role, i) => (
        <span
          key={role}
          className={`hero-role text-[clamp(18px,2vw,22px)] font-semibold tracking-[-0.02em] text-muted${
            i === activeIndex ? ' active' : ''
          }`}
        >
          {role}
        </span>
      ))}
    </div>
  );
}
