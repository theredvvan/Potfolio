import OrbitCards from '@/components/OrbitCards';
import RoleCycler from '@/components/RoleCycler';
import Link from 'next/link';

function GlobeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
      className="opacity-70"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen min-h-[100dvh] flex items-center justify-center overflow-x-hidden">
      {/* Orbiting cards (client component, behind text) */}
      <OrbitCards />

      {/* Center content */}
      <div
        className="relative text-center px-8 max-w-[560px]"
        style={{ zIndex: 10 }}
      >
        <h1
          className="font-extrabold text-ink leading-none tracking-[-0.04em] mb-2"
          style={{ fontSize: 'clamp(52px, 8vw, 100px)' }}
        >
          I'm Redwan
        </h1>

        {/* Cycling role text (client) */}
        <RoleCycler />

        <p
          className="text-muted leading-relaxed max-w-[440px] mx-auto mb-7"
          style={{ fontSize: 'clamp(15px, 1.4vw, 17px)' }}
        >
          I help growing businesses stand out, get noticed, and sell more
          through strategic branding and marketing.
        </p>

        <Link href="/contact" className="btn-pill">
          Let's talk
        </Link>
      </div>

      {/* Bottom corner labels */}
      <div className="absolute bottom-7 left-10 flex items-center gap-1.5 text-sm font-medium text-muted">
        <GlobeIcon />
        Morocco
      </div>
      <div className="absolute bottom-7 right-10 text-sm font-medium text-muted">
        ©2026
      </div>
    </section>
  );
}
