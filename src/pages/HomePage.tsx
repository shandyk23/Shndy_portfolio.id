import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SHOWCASE_SLIDES, SITE_INFO } from '../data/projects';
import { SKILLS } from '../components/SkillIcons';
import { ARCH_EASE, ARCH_SPRING, Reveal } from '../components/MagneticButton';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

function PortraitParallax() {
  const reduced = Boolean(useReducedMotion());
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 0.45, 1], [0, 0, -18]);
  const scale = useTransform(
    y,
    (offset) => 1 + (Math.abs(offset) * 2) / Math.max(1, target.current?.clientHeight ?? 1)
  );

  return (
    <div
      ref={target}
      className="relative mx-auto aspect-[3/4] w-full max-w-[220px] shrink-0 overflow-hidden rounded-2xl bg-media transition-colors duration-500 ease-out sm:max-w-[280px] md:mx-0 md:w-[320px] md:max-w-[320px] lg:w-[380px] lg:max-w-[380px]"
    >
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { y, scale }}
      >
        <img
          src={SITE_INFO.portrait}
          alt={SITE_INFO.name}
          className="h-full w-full select-none object-cover object-top"
          draggable={false}
        />
      </motion.div>
    </div>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const reduced = Boolean(useReducedMotion());

  // Hybrid Showcase Marquee + Manual Unlimited Arrow Tap + Drag
  // Preserves exact original live Vercel feel (gsap.quickSetter + gsap.utils.wrap + silky deceleration)
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLDivElement>(null);
  const rateRef = useRef({ value: 1 });
  const offsetRef = useRef(0);
  const distanceRef = useRef(0);
  const hoveredRef = useRef(false);
  const steppingRef = useRef(false);
  const suppressClickRef = useRef(false);
  const dragRef = useRef<{ id: number; x: number; start: number; moved: boolean } | null>(null);
  const drawRef = useRef<((value: number) => void) | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Interactive 10-App Skills Bar state
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const skillsBarRef = useRef<HTMLDivElement>(null);

  // Dismiss skill tooltip when tapping outside the skills bar on mobile
  useEffect(() => {
    if (!activeSkillId) return;
    const onPointerDown = (e: PointerEvent) => {
      if (skillsBarRef.current && !skillsBarRef.current.contains(e.target as Node)) {
        setActiveSkillId(null);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [activeSkillId]);

  const updateSpeed = () => {
    gsap.to(rateRef.current, {
      value: reduced || dragRef.current || steppingRef.current ? 0 : hoveredRef.current ? 0.12 : 1,
      duration: 0.65,
      ease: 'power3.out',
      overwrite: true,
    });
  };

  useEffect(() => {
    const element = trackRef.current;
    const strip = firstRef.current;
    if (!element || !strip) return;

    const move = gsap.quickSetter(element, 'x', 'px');
    const draw = (value: number) => {
      if (!distanceRef.current) return;
      offsetRef.current = gsap.utils.wrap(0, distanceRef.current, value);
      // Sub-pixel safe rounding stops shimmering/blur while keeping motion silky at 60-120Hz
      move(Math.round(-distanceRef.current - offsetRef.current));
    };

    const measure = () => {
      const ratio = distanceRef.current ? offsetRef.current / distanceRef.current : 0;
      distanceRef.current = strip.getBoundingClientRect().width;
      draw(distanceRef.current * ratio);
    };

    const observer = new ResizeObserver(measure);
    drawRef.current = draw;
    measure();
    observer.observe(strip);

    const tick = (_: number, delta: number) => {
      if (!reduced && !dragRef.current && !steppingRef.current && viewportRef.current) {
        draw(offsetRef.current + Math.min(delta, 50) * 0.045 * rateRef.current.value);
      }
    };

    gsap.ticker.add(tick);
    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      gsap.killTweensOf(rateRef.current);
      drawRef.current = null;
    };
  }, [reduced]);

  const stepSlider = (direction: 'prev' | 'next') => {
    if (!distanceRef.current || !drawRef.current) return;
    const stepSize = distanceRef.current / SHOWCASE_SLIDES.length;
    const startVal = offsetRef.current;
    const targetVal = startVal + (direction === 'next' ? stepSize : -stepSize);
    const tweenObj = { v: startVal };

    steppingRef.current = true;
    gsap.killTweensOf(rateRef.current);
    rateRef.current.value = 0;

    gsap.to(tweenObj, {
      v: targetVal,
      duration: 0.58,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: () => drawRef.current?.(tweenObj.v),
      onComplete: () => {
        steppingRef.current = false;
        updateSpeed();
      },
    });
  };

  const endDrag = (pointerId: number) => {
    if (dragRef.current?.id !== pointerId) return;
    const wasMoved = dragRef.current.moved;
    dragRef.current = null;
    setIsDragging(false);
    updateSpeed();
    if (wasMoved) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 120);
    }
  };

  // Slide-over pointer hit detection for Skills Bar (mouse slide & touch drag)
  const handleSkillsPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!skillsBarRef.current) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const skillBtn = el?.closest<HTMLElement>('[data-skill-id]');
    if (skillBtn) {
      const id = skillBtn.dataset.skillId || null;
      if (id !== activeSkillId) setActiveSkillId(id);
    }
  };

  const getTooltipPositionClass = (idx: number) => {
    const col = idx % 5;
    if (col === 0) return 'left-0 sm:left-1/2 sm:-translate-x-1/2';
    if (col === 4) return 'right-0 sm:left-1/2 sm:right-auto sm:-translate-x-1/2';
    return 'left-1/2 -translate-x-1/2';
  };

  const getArrowPositionClass = (idx: number) => {
    const col = idx % 5;
    if (col === 0) return 'left-6 sm:left-1/2 sm:-translate-x-1/2';
    if (col === 4) return 'right-6 sm:left-1/2 sm:right-auto sm:-translate-x-1/2';
    return 'left-1/2 -translate-x-1/2';
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] overflow-x-clip">
      {/* 1) Hero Title — Exact original masked upward reveal */}
      <section className="overflow-clip px-4 pt-5 pb-2 text-center sm:pt-12 sm:pb-1 lg:pt-14">
        <motion.h1
          initial={reduced ? false : { y: '106%' }}
          animate={{ y: 0 }}
          transition={{ duration: reduced ? 0 : 0.8, ease: ARCH_EASE }}
          className="font-semibold uppercase tracking-[-0.025em] text-ink"
          style={{ fontSize: 'clamp(1.95rem, 6.111vw, 5.5rem)', lineHeight: 1 }}
        >
          PORTFOLIO DESIGN
        </motion.h1>
      </section>

      {/* 2) Architectural Portfolio Showcase
             Desktop (>= 768px): preserves exact original concave panoramic frame + auto-drift + hover slowdown + drag + arrow tap
             Mobile (< 768px): flattens extreme concave masks so cards stay crisp, proportional & distortion-free */}
      <section
        aria-label="Architectural portfolio showcase"
        className="relative w-full overflow-clip py-5 sm:py-7 md:h-[clamp(360px,40vw,576px)] md:py-0"
      >
        <div
          ref={viewportRef}
          className={`relative w-full overflow-hidden touch-pan-y select-none md:absolute md:inset-x-0 md:top-[40px] md:bottom-0 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') {
              hoveredRef.current = true;
              updateSpeed();
            }
          }}
          onPointerLeave={() => {
            hoveredRef.current = false;
            updateSpeed();
          }}
          onPointerDown={(e) => {
            if (!e.isPrimary || (e.button !== 0 && e.pointerType === 'mouse')) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            dragRef.current = { id: e.pointerId, x: e.clientX, start: offsetRef.current, moved: false };
            setIsDragging(true);
            updateSpeed();
          }}
          onPointerMove={(e) => {
            const held = dragRef.current;
            if (held?.id !== e.pointerId) return;
            if (Math.abs(held.x - e.clientX) > 6) held.moved = true;
            drawRef.current?.(held.start + (held.x - e.clientX));
          }}
          onLostPointerCapture={(e) => endDrag(e.pointerId)}
          onPointerUp={(e) => endDrag(e.pointerId)}
          onPointerCancel={(e) => endDrag(e.pointerId)}
        >
          <div ref={trackRef} className="flex w-max select-none">
            {[0, 1, 2].map((copy) => (
              <div
                key={copy}
                ref={copy === 0 ? firstRef : undefined}
                aria-hidden={copy !== 1 ? true : undefined}
                className="flex shrink-0 gap-3 pr-3 md:gap-[clamp(24px,4.861vw,70px)] md:pr-[clamp(24px,4.861vw,70px)]"
              >
                {SHOWCASE_SLIDES.map((slide, idx) => (
                  <button
                    key={`${copy}-${idx}`}
                    type="button"
                    tabIndex={copy === 1 ? 0 : -1}
                    onClick={() => {
                      if (!suppressClickRef.current) {
                        onNavigate(`/projects/${slide.slug}`);
                      }
                    }}
                    className="group relative aspect-[4/3] w-[84vw] max-w-[460px] shrink-0 overflow-hidden rounded-2xl bg-media transition-colors duration-500 ease-out cursor-pointer sm:w-[440px] sm:max-w-none md:aspect-auto md:h-[clamp(280px,33.333vw,480px)] md:w-[clamp(350px,41.667vw,600px)]"
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.05]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/60 via-black/15 to-transparent p-4 sm:p-5 opacity-100 md:opacity-0 transition-opacity duration-300 md:group-hover:opacity-100">
                      <span className="text-[13px] sm:text-[14px] font-medium text-white">
                        {slide.title}
                      </span>
                      <span className="text-[12px] text-white/90">View Project ↗</span>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Gentle proportional concave masks on mobile + full panoramic curve on desktop */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-px z-10 h-5 w-full sm:h-9 md:h-[72px] lg:h-[92px]"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0L1440 0L1440 50C1440 50 1200 100 720 100C240 100 0 50 0 50L0 0Z"
            className="fill-surface transition-colors duration-500 ease-out"
          />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-5 w-full sm:h-9 md:h-[72px] lg:h-[92px]"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0 100L1440 100L1440 50C1440 50 1200 0 720 0C240 0 0 50 0 50L0 100Z"
            className="fill-surface transition-colors duration-500 ease-out"
          />
        </svg>

        {/* Manual Left / Right Unlimited Loop Arrow Controls */}
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-20 flex items-center justify-between px-3 sm:px-6 lg:px-10">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={ARCH_SPRING}
            onClick={() => stepSlider('prev')}
            aria-label="Previous project slide"
            className="pointer-events-auto flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-border-hairline bg-card/90 text-ink shadow-md backdrop-blur-md transition-colors duration-300 hover:bg-media cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={ARCH_SPRING}
            onClick={() => stepSlider('next')}
            aria-label="Next project slide"
            className="pointer-events-auto flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-border-hairline bg-card/90 text-ink shadow-md backdrop-blur-md transition-colors duration-300 hover:bg-media cursor-pointer"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
          </motion.button>
        </div>
      </section>

      {/* 3) About Kurnia Sandi */}
      <section
        aria-label="About Kurnia Sandi"
        className="mx-auto w-full max-w-[1024px] px-5 pt-10 pb-12 sm:px-10 sm:pt-16 lg:pt-[96px]"
      >
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-12 lg:gap-14">
          <PortraitParallax />

          <div className="w-full min-w-0">
            <Reveal>
              <p className="text-center text-[11px] font-medium uppercase tracking-[0.06em] text-muted sm:text-[12px] md:text-left">
                {SITE_INFO.role}
              </p>
            </Reveal>

            <Reveal i={1}>
              <h2 className="mt-2 text-center text-[30px] font-semibold leading-10 tracking-[-0.025em] text-ink sm:text-[36px] md:text-left">
                {SITE_INFO.name}
              </h2>
            </Reveal>

            <Reveal i={2}>
              <p className="mt-4 mb-7 text-[15px] leading-[1.65] text-ink sm:mb-8 sm:text-[18px] sm:leading-[28px]">
                {SITE_INFO.bio}
              </p>
            </Reveal>

            <dl className="grid grid-cols-1 gap-x-5 gap-y-5 border-t border-border-hairline pt-6 sm:grid-cols-2">
              <Reveal i={3} className="min-h-[56px] rounded-lg transition-colors duration-300 hover:bg-card/80 sm:p-2 sm:-m-2">
                <dt className="text-[11px] uppercase tracking-[0.06em] text-muted sm:text-[12px]">
                  DISCIPLINE
                </dt>
                <dd className="mt-1 text-[14px] font-medium leading-5 text-ink">
                  {SITE_INFO.discipline}
                </dd>
              </Reveal>
              <Reveal i={4} className="min-h-[56px] rounded-lg transition-colors duration-300 hover:bg-card/80 sm:p-2 sm:-m-2">
                <dt className="text-[11px] uppercase tracking-[0.06em] text-muted sm:text-[12px]">
                  PORTFOLIO FOCUS
                </dt>
                <dd className="mt-1 text-[14px] font-medium leading-5 text-ink">
                  {SITE_INFO.focus}
                </dd>
              </Reveal>
              <Reveal i={5} className="rounded-lg transition-colors duration-300 hover:bg-card/80 sm:col-span-2 sm:p-2 sm:-m-2">
                <dt className="text-[11px] uppercase tracking-[0.06em] text-muted sm:text-[12px]">
                  BACKGROUND
                </dt>
                <dd className="mt-1 text-[14px] leading-[22.75px] text-secondary">
                  {SITE_INFO.backgroundParts.map((part, i) =>
                    part.bold ? (
                      <strong key={i} className="font-semibold text-ink">
                        {part.text}
                      </strong>
                    ) : (
                      <React.Fragment key={i}>{part.text}</React.Fragment>
                    )
                  )}
                </dd>
              </Reveal>
            </dl>
          </div>
        </div>

        {/* Interactive Skills Bar — 10 Official Software Logos */}
        <Reveal i={1} className="mt-12 border-t border-border-hairline pt-8 sm:mt-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-muted sm:text-[12px]">
              SOFTWARE &amp; TOOLS
            </p>
            <p className="text-[12px] text-muted">Hover, tap, or slide to inspect</p>
          </div>

          <div
            ref={skillsBarRef}
            onPointerMove={handleSkillsPointerMove}
            onPointerLeave={() => setActiveSkillId(null)}
            className="grid grid-cols-5 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-start sm:gap-4"
          >
            {SKILLS.map((skill, idx) => {
              const isActive = activeSkillId === skill.id;
              return (
                <motion.div
                  key={skill.id}
                  data-skill-id={skill.id}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: reduced ? 0 : 0.45,
                    delay: reduced ? 0 : idx * 0.04,
                    ease: ARCH_EASE,
                  }}
                  className="relative flex flex-col items-center"
                >
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.18, ease: ARCH_EASE }}
                        className={`pointer-events-none absolute -top-12 z-30 whitespace-nowrap rounded-full border border-border-hairline bg-pill-bg px-3 py-1.5 shadow-lg ${getTooltipPositionClass(
                          idx
                        )}`}
                      >
                        <span className="block text-[12px] font-medium leading-tight text-pill-ink">
                          {skill.name}
                        </span>
                        <span
                          className={`absolute top-full -mt-[5px] h-2.5 w-2.5 rotate-45 bg-pill-bg ${getArrowPositionClass(
                            idx
                          )}`}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    type="button"
                    data-skill-id={skill.id}
                    aria-label={skill.name}
                    onMouseEnter={() => setActiveSkillId(skill.id)}
                    onFocus={() => setActiveSkillId(skill.id)}
                    onBlur={() => setActiveSkillId(null)}
                    onClick={() =>
                      setActiveSkillId((prev) => (prev === skill.id ? null : skill.id))
                    }
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    transition={ARCH_SPRING}
                    className={`relative flex aspect-square w-full max-w-[56px] sm:h-14 sm:w-14 items-center justify-center rounded-2xl border transition-colors duration-200 ease-out cursor-pointer ${
                      isActive
                        ? 'border-transparent bg-media shadow-sm'
                        : 'border-border-hairline bg-card hover:bg-media'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={reduced ? undefined : 'skill-active-ring'}
                        transition={{ duration: 0.28, ease: ARCH_EASE }}
                        className="pointer-events-none absolute inset-0 rounded-2xl border-[1.5px] border-ink/70"
                      />
                    )}
                    {skill.icon}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 4) Bottom Closing CTA */}
      <footer className="mx-auto w-full max-w-[672px] border-t border-border-hairline px-5 pt-10 pb-20 text-center sm:px-6 sm:pt-12">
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
            onClick={() => onNavigate('/projects')}
            className="link-sweep text-[15px] sm:text-[16px] font-semibold text-ink cursor-pointer"
          >
            See Projects
          </button>
        </div>
      </footer>
    </div>
  );
}
