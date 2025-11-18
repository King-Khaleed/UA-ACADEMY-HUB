import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about';
import { ProgramsSection } from '@/components/sections/programs';
import { AdmissionsSection } from '@/components/sections/admissions';
import { ContactSection } from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <AdmissionsSection />
      <ContactSection />
    </div>
  );
}
