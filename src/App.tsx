import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import { ThemeProvider } from './context/ThemeContext';
import { useRouter } from './lib/router';
import { Header } from './components/Header';
import { MenuOverlay } from './components/MenuOverlay';
import { ARCH_EASE } from './components/MagneticButton';
import { HomePage } from './pages/HomePage';
import { ProjectIndexPage } from './pages/ProjectIndexPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ContactPage } from './pages/ContactPage';

function PortfolioShell() {
  const reduced = Boolean(useReducedMotion());
  const { pathname, route, navigate } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Exact original smooth Lenis physics (lerp: 0.08, autoRaf: true, syncTouch: false)
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: true,
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  // Keep Lenis synced and scroll smoothly to top on route change
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.resize();
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
    const title =
      route.page === 'projects'
        ? 'Project Index — Kurnia Sandi'
        : route.page === 'contact'
        ? 'Kurnia Sandi — Contact'
        : route.page === 'project'
        ? `${route.slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} — Kurnia Sandi`
        : 'Kurnia Sandi — Architectural Drafter & Interior Design';
    document.title = title;
  }, [pathname, route]);

  // Pause Lenis while menu overlay is open
  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [menuOpen]);

  const routeKey =
    route.page === 'project' ? `project-${route.slug}` : route.page;

  return (
    <div className="min-h-screen w-full bg-surface text-ink transition-colors duration-500 ease-out">
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onNavigate={(to) => {
          setMenuOpen(false);
          navigate(to);
        }}
        isProjectDetail={route.page === 'project'}
        isContactPage={route.page === 'contact'}
        isTransparent={route.page === 'home' || route.page === 'contact'}
      />

      <MenuOverlay
        open={menuOpen}
        currentPath={pathname}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigate}
      />

      <main className="w-full overflow-x-clip pt-20">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={routeKey}
            initial={reduced ? false : { opacity: 0, y: 38 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: reduced ? 0 : 0.65, ease: ARCH_EASE },
            }}
            exit={{
              opacity: 0,
              scale: reduced ? 1 : 0.985,
              transition: { duration: reduced ? 0 : 0.24, ease: ARCH_EASE },
            }}
            className="min-h-[calc(100dvh-5rem)] w-full origin-top"
          >
            {route.page === 'home' && <HomePage onNavigate={navigate} />}
            {route.page === 'projects' && <ProjectIndexPage onNavigate={navigate} />}
            {route.page === 'project' && (
              <ProjectDetailPage slug={route.slug} onNavigate={navigate} />
            )}
            {route.page === 'contact' && <ContactPage onNavigate={navigate} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioShell />
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
