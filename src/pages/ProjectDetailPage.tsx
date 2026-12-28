import React, { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Expand, ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, SITE_INFO } from '../data/projects';
import { Lightbox, LightboxSlide } from '../components/Lightbox';
import { ARCH_EASE, Reveal } from '../components/MagneticButton';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

function HeroParallax({
  src,
  alt,
  onClick,
}: {
  src: string;
  alt: string;
  onClick: () => void;
}) {
  const reduced = Boolean(useReducedMotion());
  const target = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 0.45, 1], [0, 0, 32]);
  const scale = useTransform(
    y,
    (offset) => 1 + (Math.abs(offset) * 2) / Math.max(1, target.current?.clientHeight ?? 1)
  );

  return (
    <motion.button
      ref={target}
      type="button"
      onClick={onClick}
      aria-label={`Inspect ${alt}`}
      whileTap={reduced ? undefined : { scale: 0.99 }}
      className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-media transition-colors duration-500 ease-out sm:aspect-[16/9]"
    >
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { y, scale }}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full select-none object-cover"
          draggable={false}
        />
      </motion.div>
      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-card/85 text-ink opacity-90 shadow-sm backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 sm:right-4 sm:top-4 sm:opacity-0">
        <Expand className="h-4 w-4" />
      </span>
    </motion.button>
  );
}

export function ProjectDetailPage({ slug, onNavigate }: ProjectDetailPageProps) {
  const reduced = Boolean(useReducedMotion());
  const currentIdx = Math.max(
    0,
    PROJECTS.findIndex((p) => p.slug === slug)
  );
  const project = PROJECTS[currentIdx];
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const allSlides: LightboxSlide[] = useMemo(
    () => [
      {
        src: project.heroImage,
        caption: project.heroBottomCaption,
        counter: project.heroCounter,
        isCad: project.heroIsCad,
      },
      ...project.gallery.map((g) => ({
        src: g.src,
        caption: g.caption,
        counter: g.counter,
        isCad: g.isCad,
      })),
    ],
    [project]
  );

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 pt-8 pb-16 sm:px-10 sm:pt-12">
      {/* 1) Project Title & Tagline */}
      <section className="max-w-[960px]">
        <motion.h1
          initial={reduced ? false : { y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.65, ease: ARCH_EASE }}
          className="font-semibold tracking-[-0.025em] text-ink"
          style={{ fontSize: 'clamp(2.15rem, 5.2vw, 4.5rem)', lineHeight: 1.04 }}
        >
          {project.title}
        </motion.h1>
        <motion.p
          initial={reduced ? false : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.62, delay: reduced ? 0 : 0.09, ease: ARCH_EASE }}
          className="mt-4 max-w-[820px] text-[16px] leading-[1.6] text-ink sm:mt-5 sm:text-[20px] sm:leading-[28px]"
        >
          {project.tagline}
        </motion.p>
      </section>

      {/* 2) Metadata Row — Subtle staggered entrance */}
      <Reveal i={1} className="mt-8 grid grid-cols-2 gap-5 border-t border-b border-border-hairline py-5 sm:mt-10 sm:grid-cols-4 sm:gap-6 sm:py-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.06em] text-muted sm:text-[12px]">
            LOCATION
          </p>
          <p className="mt-1.5 text-[14px] font-medium text-ink sm:text-[16px]">
            {project.location}
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.06em] text-muted sm:text-[12px]">
            TYPOLOGY
          </p>
          <p className="mt-1.5 text-[14px] font-medium text-ink sm:text-[16px]">
            {project.typology}
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.06em] text-muted sm:text-[12px]">
            FLOOR AREA
          </p>
          <p className="mt-1.5 text-[14px] font-medium tabular-nums text-ink sm:text-[16px]">
            {project.floorArea}
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.06em] text-muted sm:text-[12px]">
            COMPLETED
          </p>
          <p className="mt-1.5 text-[14px] font-medium tabular-nums text-ink sm:text-[16px]">
            {project.completed}
          </p>
        </div>
      </Reveal>

      {/* 3) Hero Render with exact original smooth scroll parallax & Lightbox */}
      <figure className="mt-9 sm:mt-12">
        <p className="mb-3 text-[13px] sm:text-[14px] text-muted">{project.heroTopCaption}</p>
        <HeroParallax
          src={project.heroImage}
          alt={`${project.title} — ${project.heroTopCaption}`}
          onClick={() => setLightboxIdx(0)}
        />
        <figcaption className="mt-3 flex items-center justify-between text-[13px] sm:text-[14px] text-muted">
          <span>{project.heroBottomCaption}</span>
          <span className="tabular-nums">{project.heroCounter}</span>
        </figcaption>
      </figure>

      {/* 4) Concept Description & Material Palette */}
      <section className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <h2 className="text-[26px] font-semibold leading-[32px] tracking-[-0.025em] text-ink sm:text-[30px] sm:leading-[36px]">
            {project.conceptTitle}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.68] text-ink sm:text-[18px] sm:leading-[28px]">
            {project.conceptBody}
          </p>
        </Reveal>

        <div className="border-border-hairline lg:col-span-5 lg:border-l lg:pl-10">
          <Reveal>
            <h3 className="mb-3 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">
              MATERIAL PALETTE
            </h3>
          </Reveal>
          <dl>
            {project.materials.map((item, idx) => (
              <Reveal
                key={item.label}
                i={idx}
                className="flex justify-between gap-4 border-border-hairline py-3.5 text-[14px] leading-6 not-first:border-t sm:text-[16px]"
              >
                <dt className="shrink-0 text-muted">{item.label}</dt>
                <dd className="text-right font-medium text-ink">{item.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 5) Gallery (Renders & 2D CAD Drawings) */}
      <section className="mt-16 sm:mt-20">
        <div className="mb-6 flex items-baseline justify-between border-b border-border-hairline pb-4">
          <h2 className="text-[26px] font-semibold leading-[32px] tracking-[-0.025em] text-ink sm:text-[30px] sm:leading-[36px]">
            Gallery
          </h2>
          <span className="text-[13px] sm:text-[14px] text-muted">{project.photoCountLabel}</span>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:gap-y-10 md:grid-cols-2">
          {project.gallery.map((item, idx) => (
            <Reveal
              key={item.src}
              i={item.isFullWidth ? 0 : idx % 2}
              className={item.isFullWidth ? 'md:col-span-2' : 'md:col-span-1'}
            >
              <figure>
                <motion.button
                  type="button"
                  onClick={() => setLightboxIdx(idx + 1)}
                  whileTap={reduced ? undefined : { scale: 0.99 }}
                  aria-label={`Inspect ${item.caption}`}
                  className={`group relative w-full cursor-zoom-in overflow-hidden rounded-2xl bg-media transition-colors duration-500 ease-out ${
                    item.isFullWidth ? 'aspect-[4/3] sm:aspect-[16/9]' : 'aspect-[4/5]'
                  } ${
                    item.isCad
                      ? 'flex items-center justify-center border border-border-hairline p-2.5 sm:p-5'
                      : 'block'
                  }`}
                >
                  {item.isCad ? (
                    <span className="cad-sheet flex h-full w-full items-center justify-center overflow-hidden rounded-xl p-1.5 shadow-xs sm:p-2">
                      <img
                        src={item.src}
                        alt={`${project.title} — ${item.caption}`}
                        loading="lazy"
                        className="h-full w-full object-contain group-hover:scale-[1.02]"
                      />
                    </span>
                  ) : (
                    <img
                      src={item.src}
                      alt={`${project.title} — ${item.caption}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.04]"
                    />
                  )}
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-card/85 text-ink opacity-90 shadow-sm backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 sm:right-4 sm:top-4 sm:opacity-0">
                    <Expand className="h-4 w-4" />
                  </span>
                </motion.button>
                <figcaption className="mt-3 flex items-center justify-between text-[13px] sm:text-[14px] text-muted">
                  <span>{item.caption}</span>
                  <span className="tabular-nums">{item.counter}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5.5) Prev / Next Project Architectural Switcher */}
      <nav
        aria-label="Adjacent projects"
        className="mt-16 grid grid-cols-2 gap-4 border-t border-border-hairline pt-8 sm:mt-20"
      >
        <button
          type="button"
          onClick={() => onNavigate(`/projects/${prevProject.slug}`)}
          className="group flex flex-col items-start gap-1 text-left cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.06em] text-muted">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:-translate-x-1" />
            Previous
          </span>
          <span className="text-[16px] sm:text-[20px] font-medium text-ink transition-opacity duration-300 group-hover:opacity-75">
            {prevProject.indexTitle}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate(`/projects/${nextProject.slug}`)}
          className="group flex flex-col items-end gap-1 text-right cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.06em] text-muted">
            Next
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
          </span>
          <span className="text-[16px] sm:text-[20px] font-medium text-ink transition-opacity duration-300 group-hover:opacity-75">
            {nextProject.indexTitle}
          </span>
        </button>
      </nav>

      {/* 6) Closing CTA */}
      <footer className="mt-12 border-t border-border-hairline pt-10 pb-6 text-center">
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
          <button
            type="button"
            onClick={() => onNavigate('/projects')}
            className="link-sweep text-[15px] sm:text-[16px] font-semibold text-ink cursor-pointer"
          >
            Back to Project
          </button>
        </div>
      </footer>

      <Lightbox
        slides={allSlides}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
