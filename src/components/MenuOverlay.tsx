import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROJECTS, SITE_INFO } from '../data/projects';
import { ARCH_EASE, MagneticLink } from './MagneticButton';

interface MenuOverlayProps {
  open: boolean;
  currentPath: string;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

const PRIMARY_LINKS = [
  { label: 'Home & About', path: '/' },
  { label: 'Project Index', path: '/projects' },
  { label: 'Contact us', path: '/contact' },
];

export function MenuOverlay({ open, currentPath, onClose, onNavigate }: MenuOverlayProps) {
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const handleLink = (path: string) => {
    onClose();
    onNavigate(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          initial={reduced ? false : { clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: reduced ? 0 : 0.55, ease: ARCH_EASE }}
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-surface px-6 pt-24 pb-10 transition-colors duration-500 ease-out sm:px-10"
          data-lenis-prevent
        >
          {/* Centered Oversized Architectural Links (exact original feel) */}
          <nav
            aria-label="Portfolio pages"
            className="my-auto flex flex-col items-center gap-4 sm:gap-5 text-center"
          >
            {PRIMARY_LINKS.map((item, idx) => {
              const active =
                item.path === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(item.path);
              return (
                <div key={item.path} className="overflow-hidden p-1">
                  <motion.div
                    initial={reduced ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '100%', opacity: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.54,
                      ease: ARCH_EASE,
                      delay: reduced ? 0 : 0.13 + idx * 0.085,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleLink(item.path)}
                      className={`link-sweep font-semibold tracking-[-0.04em] cursor-pointer transition-colors duration-300 ${
                        active ? 'text-ink' : 'text-ink/70 hover:text-ink'
                      }`}
                      style={{ fontSize: 'clamp(2.35rem, 6.8vw, 5.25rem)', lineHeight: 1.06 }}
                    >
                      {item.label}
                    </button>
                  </motion.div>
                </div>
              );
            })}

            {/* Subtle quick-jump residence pills */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, delay: reduced ? 0 : 0.38, ease: ARCH_EASE }}
              className="mt-6 flex max-w-[680px] flex-wrap items-center justify-center gap-2"
            >
              {PROJECTS.map((project) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => handleLink(`/projects/${project.slug}`)}
                  className="rounded-full border border-border-hairline bg-card px-3.5 py-1.5 text-[12px] font-medium text-muted transition-colors duration-300 hover:bg-media hover:text-ink cursor-pointer"
                >
                  {project.indexTitle}
                </button>
              ))}
            </motion.div>
          </nav>

          {/* Footer Contact Bar */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, delay: reduced ? 0 : 0.42, ease: ARCH_EASE }}
            className="mx-auto mt-10 flex w-full max-w-[1024px] flex-col items-center justify-between gap-3 border-t border-border-hairline pt-6 text-[13px] sm:flex-row sm:text-[14px]"
          >
            <span className="text-muted">
              {SITE_INFO.name} — {SITE_INFO.discipline}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-6 font-medium text-ink">
              <MagneticLink href={SITE_INFO.emailHref} className="link-sweep cursor-pointer">
                {SITE_INFO.email}
              </MagneticLink>
              <MagneticLink
                href={SITE_INFO.whatsappHref}
                external
                className="link-sweep cursor-pointer tabular-nums"
              >
                {SITE_INFO.whatsappDisplay}
              </MagneticLink>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
