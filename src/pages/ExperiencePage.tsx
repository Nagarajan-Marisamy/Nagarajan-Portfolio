import { ExperienceSection } from '../components/ExperienceSection';
import { LeadershipSection } from '../components/LeadershipSection';

interface ExperiencePageProps {
  isDark: boolean;
}

export function ExperiencePage({ isDark }: ExperiencePageProps) {
  return (
    <>
      <ExperienceSection isDark={isDark} />
      <LeadershipSection />
    </>
  );
}

export default ExperiencePage;
