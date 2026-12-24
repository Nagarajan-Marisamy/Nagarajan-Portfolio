import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { AnimatedBackground } from './components/AnimatedBackground';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { useTheme } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { portfolio } from './data/portfolio';
import { getRouteTitle, routeLoaders } from './routes';

const ExperiencePage = lazy(routeLoaders.experience);
const CertificatesPage = lazy(routeLoaders.certificates);
const ResumePage = lazy(routeLoaders.resume);
const NotFoundPage = lazy(routeLoaders.notFound);

const SITE_ORIGIN = 'https://nagarajanm-portfolio.vercel.app';
const BASE_EASE = [0.22, 1, 0.36, 1] as const;

function RouteLoader() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-32 pb-20 sm:px-6 lg:px-8" aria-busy="true">
      <div className="space-y-4">
        <div className="h-10 w-64 rounded-lg bg-[var(--bg-surface-elevated)] animate-pulse" />
        <div className="h-5 w-96 max-w-full rounded-lg bg-[var(--bg-surface)] animate-pulse" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="h-48 rounded-2xl bg-[var(--bg-surface)] animate-pulse" />
          <div className="h-48 rounded-2xl bg-[var(--bg-surface)] animate-pulse" />
          <div className="h-48 rounded-2xl bg-[var(--bg-surface)] animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = getRouteTitle(location.pathname, portfolio.certificates.length);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = `${SITE_ORIGIN}${location.pathname === '/' ? '/' : location.pathname}`;
    }
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col">
        <AnimatedBackground />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar isDark={isDark} toggleTheme={toggleTheme} />

        <main id="main-content" className="relative z-10 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: BASE_EASE }}
            >
              <Suspense fallback={<RouteLoader />}>
                <Routes location={location}>
                  <Route path="/" element={<HomePage isDark={isDark} />} />
                  <Route path="/about" element={<AboutSection />} />
                  <Route path="/skills" element={<SkillsSection />} />
                  <Route path="/projects" element={<ProjectsSection />} />
                  <Route path="/experience" element={<ExperiencePage isDark={isDark} />} />
                  <Route path="/leadership" element={<ExperiencePage isDark={isDark} />} />
                  <Route path="/certifications" element={<CertificationsSection />} />
                  <Route path="/certificates" element={<CertificatesPage />} />
                  <Route path="/contact" element={<ContactSection />} />
                  <Route path="/resume" element={<ResumePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer isDark={isDark} />
      </div>
    </MotionConfig>
  );
}
