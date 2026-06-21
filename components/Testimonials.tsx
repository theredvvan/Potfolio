import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';

const TESTIMONIALS = [
  {
    logo: '/images/testimonial-richniche.png',
    logoAlt: 'Rich+Niche Marketing Academy',
    quote:
      'I was amazed by how creative and high-quality the designs were. The work that he did improved my brand image.',
    name: 'RichUx',
    title: 'CEO of Rich+Niche Marketing Academy',
  },
  {
    logo: '/images/testimonial-clicks4you.png',
    logoAlt: 'Clicks4You',
    quote:
      'Redwan is a team player and an empathetic creator. He takes direction well but has the ability to offer his own strategies and ideas.',
    name: 'Tal Koren',
    title: 'Digital Marketer',
  },
];

export default function Testimonials() {
  return (
    <section className="border-t border-border py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <ScrollReveal>
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-muted mb-8">
            • PEOPLE SAY
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1} as="article">
              <div className="bg-card rounded-[18px] p-9 flex flex-col gap-5 h-full">
                <Image
                  src={t.logo}
                  alt={t.logoAlt}
                  width={120}
                  height={40}
                  className="h-10 w-auto object-contain object-left"
                />
                <blockquote className="text-[15px] leading-[1.7] text-ink flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <footer>
                  <p className="text-sm font-bold text-ink">{t.name}</p>
                  <p className="text-[13px] text-muted">{t.title}</p>
                </footer>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
