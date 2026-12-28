import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { MagneticButton, ARCH_EASE, ARCH_SPRING } from './MagneticButton';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onNavigate: (path: string) => void;
  isProjectDetail?: boolean;
  isContactPage?: boolean;
  isTransparent?: boolean;
}

export function Header({
  menuOpen,
  onToggleMenu,
  onNavigate,
  isProjectDetail = false,
  isContactPage = false,
  isTransparent = false,
}: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  // Subtle architectural reading progress hairline on Project Detail pages
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showSurface = menuOpen || scrolled || !isTransparent;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-20 w-full transition-[background-color,border-color,backdrop-filter] duration-500 ease-out ${
        showSurface
          ? 'border-b border-border-hairline/70 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
      style={showSurface ? { backgroundColor: 'var(--header-bg)' } : undefined}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: Brand Mark */}
        <MagneticButton
          onClick={() => onNavigate(isProjectDetail ? '/projects' : '/')}
          ariaLabel={isProjectDetail ? 'Back to Project Index' : 'Kurnia Sandi Home'}
          className="flex h-10 w-10 items-center justify-center text-ink transition-opacity duration-300 hover:opacity-70 cursor-pointer"
        >
          <BrandMark className="h-7 w-7" />
        </MagneticButton>

        {/* Center: Minimal 2-line hamburger toggle */}
        <motion.button
          type="button"
          onClick={onToggleMenu}
          whileTap={{ scale: 0.96 }}
          transition={ARCH_SPRING}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="group absolute left-1/2 -translate-x-1/2 flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full text-ink transition-colors duration-300 hover:bg-card/80 cursor-pointer"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 3.25 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.35, ease: ARCH_EASE }}
            className="block h-[1.5px] w-6 rounded-full bg-ink transition-transform motion-safe:group-hover:-translate-y-0.5"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -3.25 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.35, ease: ARCH_EASE }}
            className="block h-[1.5px] w-6 rounded-full bg-ink transition-transform motion-safe:group-hover:translate-y-0.5"
          />
        </motion.button>

        {/* Right: Theme Toggle + Contact Us Pill */}
        <div className="flex items-center gap-2 sm:gap-3">
          <MagneticButton
            onClick={toggleTheme}
            ariaLabel={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border-hairline bg-card/90 text-ink backdrop-blur-sm transition-colors duration-500 ease-out hover:bg-media cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'light' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, scale: 0.55, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.55, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="flex items-center justify-center"
                >
                  <Moon className="h-[17px] w-[17px]" strokeWidth={1.75} />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, scale: 0.55, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -90, scale: 0.55, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="flex items-center justify-center"
                >
                  <Sun className="h-[17px] w-[17px]" strokeWidth={1.75} />
                </motion.span>
              )}
            </AnimatePresence>
          </MagneticButton>

          {!isContactPage && (
            <MagneticButton
              onClick={() => onNavigate('/contact')}
              className="h-10 rounded-full bg-pill-bg px-4 sm:px-5 text-[13px] sm:text-[14px] font-medium leading-5 text-pill-ink transition-colors duration-500 ease-out hover:opacity-85 cursor-pointer whitespace-nowrap"
            >
              Contact us
            </MagneticButton>
          )}
        </div>
      </div>

      {/* Scroll-linked reading progress hairline (Project Detail only) */}
      {isProjectDetail && !menuOpen && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScale }}
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1.5px] origin-left bg-ink/80"
        />
      )}
    </header>
  );
}
