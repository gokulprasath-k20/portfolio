import { BackgroundWrapper } from "@/components/BackgroundWrapper";
import { Navigation } from "@/components/Navigation";
import { ScrollChapterRail } from "@/components/ScrollChapterRail";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <BackgroundWrapper>
      <Navigation />
      <ScrollChapterRail />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </BackgroundWrapper>
  );
}
