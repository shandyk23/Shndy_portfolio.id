import React, { useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, Project, SITE_INFO } from '../data/projects';
import { ARCH_EASE, ARCH_SPRING, Reveal } from '../components/MagneticButton';

interface ProjectIndexPageProps {
  onNavigate: (path: string) => void;
}

type FilterKey = 'all' | 'residences';
type ViewMode = 'grid' | 'list';

function ProjectItem({
  project,
  i,
  list,
  isPreviewed,
  onNavigate,
  onRowPointerMove,
  onRowPointerLeave,
}: {
  project: Project;
  i: number;
  list: boolean;
  isPreviewed: boolean;
  onNavigate: (path: string) => void;
  onRowPointerMove: (e: React.PointerEvent, project: Project) => void;
  onRowPointerLeave: () => void;
}) {
  const reduced = Boolean(useReducedMotion());
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [hover, setHover] = useState(false);

  return (
    <motion.article
      layout={!reduced}
      transition={{ layout: { duration: 0.55, ease: ARCH_EASE } }}
      exit={reduced ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
      className="min-w-0"
    >
      <Reveal i={i % 3}>
        <motion.button
          type="button"
          onClick={() => onNavigate(`/projects/${project.slug}`)}
          onPointerEnter={(e) => {
            if (list) onRowPointerMove(e, project);
          }}
          onPointerMove={(e) => {
            if (list) onRowPointerMove(e, project);
          }}
          onPointerLeave={() => {
            if (list) onRowPointerLeave();
          }}
          aria-label={`View Project: ${project.indexTitle}`}
          whileTap={reduced ? undefined : { scale: 0.975 }}
          transition={ARCH_SPRING}
          className={`group w-full text-left cursor-pointer transition-colors duration-300 ${
            list
              ? 'grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-border-hairline py-4 hover:bg-card sm:gap-6 md:grid-cols-12 md:gap-4 md:px-2 md:py-5'
              : 'flex flex-col gap-3 rounded-2xl'
          }`}
        >
          {/* Shared FLIP Thumbnail */}
          <motion.div
            layout={!reduced}
            transition={{ layout: { duration: 0.55, ease: ARCH_EASE } }}
            className={`relative overflow-hidden bg-media transition-colors duration-500 ease-out ${
              list
                ? 'aspect-[4/5] w-14 shrink-0 rounded-lg sm:w-20 md:col-span-1 md:w-16'
                : 'aspect-[4/5] w-full rounded-2xl'
            }`}
            onPointerEnter={(e) => {
              if (!list && e.pointerType === 'mouse') setHover(true);
            }}
            onPointerLeave={() => setHover(false)}
            onPointerMove={(e) => {
              if (list) return;
              const rect = e.currentTarget.getBoundingClientRect();
              x.set(gsap.utils.clamp(68, Math.max(68, rect.width - 68), e.clientX - rect.left));
              y.set(gsap.utils.clamp(24, rect.height - 24, e.clientY - rect.top));
            }}
          >
            <img
              src={project.cardImage}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.06]"
            />
            <AnimatePresence>
              {hover && !list && !reduced && (
                <motion.span
                  aria-hidden="true"
                  style={{ x, y }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="pointer-events-none absolute top-0 left-0 z-10 hidden whitespace-nowrap lg:block"
                >
                  <span className="block -translate-x-1/2 -translate-y-1/2 rounded-full bg-pill-bg px-4 py-2 text-[13px] font-medium text-pill-ink shadow-xl">
                    View Project ↗
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Title & Metadata (morphs cleanly via layout="position") */}
          <motion.div
            layout="position"
            transition={{ layout: { duration: 0.5, ease: ARCH_EASE } }}
            className={
              list
                ? 'min-w-0 md:col-span-3'
                : 'min-w-0 space-y-0.5'
            }
          >
            <h2 className="text-[17px] sm:text-[18px] font-medium leading-[26px] text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:-translate-y-0.5">
              {list ? project.title : project.indexTitle}
            </h2>
            <p className={`text-[13px] sm:text-[14px] leading-5 text-muted ${list ? 'md:hidden' : ''}`}>
              {project.location}
            </p>
            <div
              className={`flex items-center gap-2 text-[13px] sm:text-[14px] leading-5 tabular-nums text-muted ${
                list ? 'mt-0.5 md:hidden' : ''
              }`}
            >
              <span className={list ? 'font-medium text-ink' : ''}>{project.floorArea}</span>
              <span aria-hidden="true">·</span>
              <span>{project.completed}</span>
            </div>
          </motion.div>

          {/* Extra Columns (Desktop Index List only) */}
          {list && (
            <>
              <div className="hidden text-[14px] text-muted md:col-span-3 md:block">
                {project.location}
              </div>
              <div className="hidden text-[14px] text-muted md:col-span-2 md:block">
                {project.typology}
              </div>
              <div className="hidden text-right text-[14px] font-medium tabular-nums text-ink md:col-span-1 md:block">
                {project.floorArea}
              </div>
              <div className="hidden text-right text-[14px] tabular-nums text-muted md:col-span-1 md:block">
                {project.completed}
              </div>
              <div className="flex justify-end md:col-span-1">
                <ArrowUpRight
                  className={`h-4 w-4 text-ink transition-all duration-300 ${
                    isPreviewed
                      ? 'translate-x-0.5 -translate-y-0.5 opacity-100'
                      : 'opacity-40'
                  }`}
                />
              </div>
            </>
          )}
        </motion.button>
      </Reveal>
    </motion.article>
  );
}

export function ProjectIndexPage({ onNavigate }: ProjectIndexPageProps) {
  const reduced = Boolean(useReducedMotion());
  const [filter, setFilter] = useState<FilterKey>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [rowPreview, setRowPreview] = useState<{
    project: Project | null;
    x: number;
    y: number;
  }>({ project: null, x: 0, y: 0 });

  const isList = viewMode === 'list';
  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === 'Residences');

  const handleRowPointerMove = (e: React.PointerEvent, project: Project) => {
    if (e.pointerType !== 'mouse') return;
    const clampedX = Math.min(e.clientX + 28, window.innerWidth - 272);
    const clampedY = Math.max(88, Math.min(e.clientY - 108, window.innerHeight - 240));
    setRowPreview({ project, x: clampedX, y: clampedY });
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-8 pb-16 sm:px-10 sm:pt-12">
      {/* Header */}
      <section className="max-w-[1056px]">
        <motion.h1
          initial={reduced ? false : { y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.65, ease: ARCH_EASE }}
          className="font-semibold tracking-[-0.025em] text-ink"
          style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)', lineHeight: 1 }}
        >
          Project Index
        </motion.h1>
        <motion.p
          initial={reduced ? false : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.62, delay: reduced ? 0 : 0.09, ease: ARCH_EASE }}
          className="mt-5 max-w-[460px] text-[17px] leading-[26px] text-ink sm:text-[20px] sm:leading-[28px]"
        >
          Selected residential commissions shaped from first principles.
        </motion.p>
      </section>

      <LayoutGroup>
        {/* Filter & View Controls */}
        <section className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-5 lg:mt-12">
          <div className="flex items-center gap-2" role="group" aria-label="Filter by typology">
            {[
              { key: 'all' as FilterKey, label: `All (${PROJECTS.length})` },
              { key: 'residences' as FilterKey, label: 'Residences' },
            ].map((tab) => {
              const active = filter === tab.key;
              return (
                <motion.button
                  key={tab.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tab.key)}
                  whileTap={reduced ? undefined : { scale: 0.96 }}
                  transition={ARCH_SPRING}
                  className={`relative rounded-full px-4 py-2 text-[14px] font-medium leading-5 transition-colors duration-300 cursor-pointer ${
                    active ? 'text-pill-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={reduced ? undefined : 'project-filter-pill'}
                      transition={{ duration: 0.42, ease: ARCH_EASE }}
                      className="absolute inset-0 rounded-full bg-pill-bg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-[14px]" role="group" aria-label="Layout view">
            {(['grid', 'list'] as ViewMode[]).map((mode) => (
              <motion.button
                key={mode}
                type="button"
                aria-pressed={viewMode === mode}
                onClick={() => {
                  setViewMode(mode);
                  if (mode === 'grid') setRowPreview({ project: null, x: 0, y: 0 });
                }}
                whileTap={reduced ? undefined : { scale: 0.96 }}
                transition={ARCH_SPRING}
                className={`cursor-pointer transition-colors duration-300 ${
                  viewMode === mode
                    ? 'font-semibold text-ink underline underline-offset-4'
                    : 'font-medium text-muted hover:text-ink'
                }`}
              >
                {mode === 'grid' ? 'Grid' : 'Index List'}
              </motion.button>
            ))}
          </div>
        </section>

        {/* Desktop Column Headers (Index List only) */}
        <AnimatePresence>
          {isList && (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: ARCH_EASE }}
              className="mt-6 hidden grid-cols-12 items-center gap-4 border-b border-border-hairline px-2 pb-3 text-[12px] font-medium uppercase tracking-[0.06em] text-muted md:grid"
            >
              <div className="col-span-4">Project</div>
              <div className="col-span-3">Location</div>
              <div className="col-span-2">Typology</div>
              <div className="col-span-1 text-right">Floor Area</div>
              <div className="col-span-1 text-right">Completed</div>
              <div className="col-span-1 text-right" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unified FLIP Grid / List Container */}
        <section className={isList ? 'mt-0' : 'mt-8'}>
          <div
            className={`relative grid gap-x-6 ${
              isList
                ? 'grid-cols-1'
                : 'grid-cols-1 gap-y-[clamp(28px,3vw,44px)] sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            <AnimatePresence initial={false} mode="popLayout">
              {filtered.map((project, idx) => (
                <ProjectItem
                  key={project.slug}
                  project={project}
                  i={idx}
                  list={isList}
                  isPreviewed={rowPreview.project?.slug === project.slug}
                  onNavigate={onNavigate}
                  onRowPointerMove={handleRowPointerMove}
                  onRowPointerLeave={() => setRowPreview({ project: null, x: 0, y: 0 })}
                />
              ))}
            </AnimatePresence>
          </div>
          <span className="sr-only" role="status">
            {filtered.length} projects
          </span>
        </section>
      </LayoutGroup>

      {/* Floating Image Preview (Desktop Index List Row Hover) */}
      <AnimatePresence>
        {isList && rowPreview.project && !reduced && (
          <motion.div
            key="list-preview"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1, x: rowPreview.x, y: rowPreview.y }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{
              opacity: { duration: 0.18 },
              scale: { duration: 0.22, ease: ARCH_EASE },
              x: { type: 'spring', stiffness: 320, damping: 30, mass: 0.4 },
              y: { type: 'spring', stiffness: 320, damping: 30, mass: 0.4 },
            }}
            className="pointer-events-none fixed left-0 top-0 z-50 hidden w-60 overflow-hidden rounded-2xl border border-border-hairline bg-card p-1.5 shadow-2xl lg:block"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-media">
              <img
                src={rowPreview.project.cardImage}
                alt={rowPreview.project.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-2 pt-2 pb-1 text-[12px]">
              <span className="font-medium text-ink">{rowPreview.project.indexTitle}</span>
              <span className="tabular-nums text-muted">
                {rowPreview.project.floorArea} · {rowPreview.project.completed}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Closing CTA */}
      <footer className="mx-auto mt-16 w-full max-w-[832px] border-t border-border-hairline pt-12 text-center">
        <p className="text-[17px] leading-[26px] text-ink sm:text-[20px] sm:leading-[28px]">
          {SITE_INFO.closingLine}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-8">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="link-sweep text-[15px] sm:text-[16px] font-semibold text-ink cursor-pointer"
          >
            Contact us
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="link-sweep text-[15px] sm:text-[16px] font-semibold text-ink cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </footer>
    </div>
  );
}
