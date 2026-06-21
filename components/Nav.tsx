'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Works', href: '/works' },
  { label: 'Blog', href: '/blog' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-[18px] transition-all duration-300',
        scrolled && 'bg-bg/90 backdrop-blur-md shadow-[0_1px_0_rgba(28,27,25,0.08)]'
      )}
    >
      <Link href="/" aria-label="O.REDWAN home">
        <Image
          src="/images/logo.svg"
          alt="O.REDWAN"
          width={120}
          height={28}
          priority
        />
      </Link>

      {/* Center pill — hidden on mobile */}
      <div className="hidden md:flex items-center gap-0.5 bg-[rgba(28,27,25,0.07)] rounded-full p-1.5">
        {NAV_LINKS.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className="px-4 py-2 rounded-full text-sm font-medium text-muted hover:text-ink hover:bg-[rgba(28,27,25,0.05)] transition-colors"
          >
            {label}
          </Link>
        ))}
      </div>

      <Link
        href="/contact"
        className="px-[22px] py-[10px] rounded-full bg-card text-sm font-semibold text-ink border border-border hover:shadow-[0_2px_8px_rgba(0,0,0,0.10)] hover:bg-white transition-all"
      >
        Contact
      </Link>
    </nav>
  );
}
