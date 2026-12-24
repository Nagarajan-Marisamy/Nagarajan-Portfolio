import { HeroSection } from '../components/HeroSection';
import { TaglineReveal } from '../components/TaglineReveal';
import { ProjectsSection } from '../components/ProjectsSection';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { LeadershipSection } from '../components/LeadershipSection';
import { CertificationsSection } from '../components/CertificationsSection';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TaglineReveal text="Hardware discipline meets modern security engineering across Python tools, Java concurrency, and cloud infrastructure." />
      <ProjectsSection asSection />
      <AboutSection asSection />
      <SkillsSection asSection />
      <ExperienceSection asSection />
      <LeadershipSection />
      <CertificationsSection asSection />
      <ContactSection asSection />
    </>
  );
}

export default HomePage;
