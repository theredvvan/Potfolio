import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';

const SERVICES = [
  {
    title: 'Branding',
    tagline: 'Brands that resonate',
    img: '/images/service-branding.png',
    alt: 'Branding work preview',
  },
  {
    title: 'Funnels',
    tagline: 'Systems that sell',
    img: '/images/service-funnels.png',
    alt: 'Funnel design preview',
  },
  {
    title: 'Content',
    tagline: 'Scroll stops here',
    img: '/images/service-content.png',
    alt: 'Content design preview',
  },
];

export default function Services() {
  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">

          {/* Left: sticky intro text */}
          <div className="lg:sticky lg:top-28">
            <ScrollReveal>
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-muted mb-8">
                • HOW I HELP
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2
                className="font-bold text-ink tracking-[-0.025em] leading-[1.4]"
                style={{ fontSize: 'clamp(22px, 2.4vw, 30px)' }}
              >
                Every project starts with a problem to solve. Whether it's a
                brand that doesn't feel right or content that isn't converting,
                this is how I fix it.
              </h2>
            </ScrollReveal>
          </div>

          {/* Right: service cards */}
          <div className="flex flex-col gap-4">
            {SERVICES.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1 + 0.1} as="article">
                <div className="bg-card rounded-[18px] px-7 py-6 flex items-center justify-between gap-6 hover:shadow-[0_4px_20px_rgba(0,0,0,0.07)] transition-shadow duration-300">
                  <div>
                    <h3 className="text-lg font-bold tracking-[-0.02em] text-ink mb-1">
                      {s.title}
                    </h3>
                    <p className="text-sm text-muted">{s.tagline}</p>
                  </div>
                  <Image
                    src={s.img}
                    alt={s.alt}
                    width={100}
                    height={80}
                    className="w-[100px] h-[80px] object-cover rounded-[10px] flex-shrink-0"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
