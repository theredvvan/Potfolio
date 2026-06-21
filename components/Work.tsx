import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

const PROJECTS = [
  {
    slug: 'hubwell',
    title: 'Hubwell',
    description:
      'Crafting a premium real estate brand from the ground up: identity, system, and guidelines.',
    banner: '/images/hubwell-banner.webp',
    badge: '/images/hubwell-logo.webp',
    badgeAlt: 'Hubwell logo',
    variant: 'badge' as const,
  },
  {
    slug: 'movi',
    title: 'Movi',
    description: 'Cutting-edge running gear designed to enhance every stride.',
    banner: '/images/movi-woman.webp',
    overlay: '/images/movi-fabric.webp',
    variant: 'overlay' as const,
  },
  {
    slug: 'grano',
    title: 'Grano',
    description: 'Sustainable brand focused on outdoor living.',
    banner: '/images/grano-landscape.webp',
    phone: '/images/grano-phone.webp',
    variant: 'phone' as const,
  },
];

export default function Work() {
  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <ScrollReveal>
          <h2
            className="font-extrabold text-ink tracking-[-0.03em] leading-tight mb-12"
            style={{ fontSize: 'clamp(36px, 4vw, 52px)' }}
          >
            My work
          </h2>
        </ScrollReveal>

        <div className="flex flex-col gap-6">
          {PROJECTS.map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 0.08} as="article">
              <div className="bg-card rounded-[18px] overflow-hidden group work-card transition-shadow duration-300 hover:shadow-[0_8px_40px_rgba(0,0,0,0.10)]">
                <Link
                  href={`/works/${project.slug}`}
                  aria-label={`View ${project.title} case study`}
                >
                  {/* Media */}
                  <div className="relative h-[380px] md:h-[420px] overflow-hidden">
                    <Image
                      src={project.banner}
                      alt={`${project.title} project`}
                      fill
                      sizes="(max-width: 1200px) 100vw, 1200px"
                      className="work-img object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                    />

                    {/* Badge variant (Hubwell logo stamp) */}
                    {project.variant === 'badge' && project.badge && (
                      <div className="absolute top-5 right-5 w-16 h-16 rounded-xl overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.15)]">
                        <Image
                          src={project.badge}
                          alt={project.badgeAlt ?? ''}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}

                    {/* Overlay variant (Movi fabric) */}
                    {project.variant === 'overlay' && project.overlay && (
                      <div className="absolute bottom-0 right-0 w-[38%] h-[80%] overflow-hidden rounded-tl-xl">
                        <Image
                          src={project.overlay}
                          alt=""
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}

                    {/* Phone variant (Grano) */}
                    {project.variant === 'phone' && project.phone && (
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[90%] w-auto">
                        <Image
                          src={project.phone}
                          alt="Grano on mobile"
                          height={380}
                          width={200}
                          className="h-full w-auto object-contain drop-shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
                        />
                      </div>
                    )}
                  </div>

                  {/* Text */}
                  <div className="px-7 py-6">
                    <h3 className="text-xl font-bold tracking-[-0.02em] mb-1.5 text-ink">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
