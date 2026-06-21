import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import Work from '@/components/Work';
import Services from '@/components/Services';
import CTA from '@/components/CTA';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Testimonials />
      <Work />
      <Services />
      <CTA />
    </main>
  );
}
