import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

export default function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <ScrollReveal>
          <div className="bg-card rounded-[28px] px-10 py-[72px] md:px-20 max-w-[640px]">
            <span className="inline-block text-[12px] font-bold tracking-[0.08em] uppercase text-muted border border-border rounded-full px-3.5 py-1.5 mb-5">
              Let's talk
            </span>

            <h2
              className="font-extrabold text-ink tracking-[-0.03em] leading-[1.2] mb-7"
              style={{ fontSize: 'clamp(26px, 3vw, 38px)' }}
            >
              Let's build something that looks great, and actually grows your
              business.
            </h2>

            <Link href="/contact" className="btn-pill">
              Start now
            </Link>

            <p className="mt-4 text-sm text-muted leading-relaxed max-w-xs">
              One message is all it takes. Let's see what we can build together.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
