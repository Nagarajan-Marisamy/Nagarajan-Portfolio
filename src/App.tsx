import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { useTheme } from './hooks/useTheme';
import { HeroSection } from './components/HeroSection';

const AboutSection = lazy(() => import('./components/AboutSection'));
const SkillsSection = lazy(() => import('./components/SkillsSection'));
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const CertificationsSection = lazy(() => import('./components/CertificationsSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center">
      <p className="font-mono text-xs text-[var(--text-muted)]">Loading…</p>
    </div>
  );
}

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col">
        <AnimatedBackground isDark={isDark} />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar isDark={isDark} toggleTheme={toggleTheme} />

        <main id="main-content" className="relative z-10 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <Suspense fallback={<RouteLoader />}>
                <Routes location={location}>
                  <Route path="/" element={<HeroSection isDark={isDark} />} />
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
