import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about';
import { ProgramsSection } from '@/components/sections/programs';
import { AdmissionsSection } from '@/components/sections/admissions';
import { ContactSection } from '@/components/sections/contact';
import { GallerySection } from '@/components/sections/gallery';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { EventsSection } from '@/components/sections/events';
import { FaqSection } from '@/components/sections/faq';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <TestimonialsSection />
      <GallerySection />
      <EventsSection />
      <AdmissionsSection />
      <FaqSection />
      <ContactSection />
    </div>
  );
}
