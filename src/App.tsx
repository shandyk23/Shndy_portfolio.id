import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent, ReactNode, Ref } from 'react'
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import gsap from 'gsap'
import Lenis from 'lenis'
import { projects } from './projects'
import type { ImageSlot } from './projects'

const assets = '/assets/'
const ease = [0.22, 1, 0.36, 1] as const
const spring = { type: 'spring', stiffness: 395, damping: 27 } as const
const tagline = 'Residential and commercial design, carried from early layout to clear technical drawings.'
const role = 'ARCHITECTURAL drafter & INTERIOR DESIGN '
const logo = 'a2686494acc762bb.svg'
const portrait = 'f4df757d34d2cfb6.png'
const inkPill = 'rounded-full bg-ink px-5 py-2.5 text-white font-medium font-[500] text-sm leading-5'
const underline = 'relative underline decoration-[#a3a3a3] decoration-1 after:absolute after:inset-x-0 after:bottom-[1px] after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100'
const caption = 'text-sm leading-5 text-caption'
const label = 'text-xs leading-4 tracking-[0.6px] uppercase text-caption'
const heading = 'font-semibold font-[600] tracking-[-0.75px] text-[30px] leading-9'
const pageTitle = 'font-semibold font-[600] tracking-[-1.8px] text-[clamp(42px,5vw,72px)] leading-none'
const hoverTarget = 'relative before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2'
const deck = [
  ['e495f109997212e7.png', 'Virly House — View 1'], ['aad86227ad0324d9.png', 'Virly House — View 2'],
  ['7d0c04a4ca5f4024.png', 'Neta House'], ['b064be4d3ff2dcba.png', 'Dry Garden — Side View'],
  ['f7acfb8bbd8e178a.png', 'Dry Garden — Front View'], ['820ed0d5c2cb4ef3.png', 'Gerry House'],
  ['ce128f6775c9929f.png', 'Tiara House'], ['79928eebdfb6c9a1.png', 'Fanessa House'],
]

function Photo({ file, alt, className, style }: { file: string; alt: string; className?: string; style?: CSSProperties }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className="absolute inset-0 grid place-items-center bg-[#f5f5f5] p-4 text-center text-sm text-ink" role="img" aria-label={`${alt || 'Image'} unavailable`}>{alt || 'Image'} unavailable</span>
    : <img src={assets + file} alt={alt} draggable={false} onError={() => setFailed(true)} className={className} style={style} />
}

function Slot({ image, alt = image.label }: { image: ImageSlot; alt?: string }) {
  const [left, top, width] = image.crop ?? ['0%', '0%', '100%']
  return <Photo file={image.file} alt={alt} className="absolute h-full max-w-none select-none" style={{ left, top, width, objectFit: image.fit ?? 'cover' }} />
}

function MagneticLink({ href, children, className = '', onClick, ariaLabel, current }: {
  href: string; children: ReactNode; className?: string; onClick?: (event: MouseEvent<HTMLAnchorElement>) => void; ariaLabel?: string; current?: boolean
}) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const mx = useSpring(x, spring)
  const my = useSpring(y, spring)
  return <motion.a href={href} className={`inline-flex items-center justify-center ${hoverTarget} ${className}`}
    aria-label={ariaLabel} aria-current={current ? 'page' : undefined}
    target={href.startsWith('https:') ? '_blank' : undefined} rel={href.startsWith('https:') ? 'noopener noreferrer' : undefined}
    onClick={onClick}
    onPointerMove={event => {
      if (reduced || event.pointerType !== 'mouse') return
      const r = event.currentTarget.getBoundingClientRect()
      x.set(gsap.utils.clamp(-7, 7, (event.clientX - r.left - r.width / 2) * .18))
      y.set(gsap.utils.clamp(-5, 5, (event.clientY - r.top - r.height / 2) * .18))
    }}
    onPointerLeave={() => { x.set(0); y.set(0) }}
    style={reduced ? undefined : { x: mx, y: my }} whileTap={reduced ? undefined : { scale: .96 }} transition={spring}>
    {children}
  </motion.a>
}

function Reveal({ children, i = 0, className = '' }: { children: ReactNode; i?: number; className?: string }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some', margin: '24px' }} transition={{ duration: reduced ? 0 : .62, delay: reduced ? 0 : i * .09, ease }}>
    {children}
  </motion.div>
}

function Footer({ page }: { page: string }) {
  const items = page === 'home' ? [['contact', 'Contact us'], ['projects', 'See Projects']]
    : page === 'contact' ? [['home', 'Back to Home'], ['projects', 'See Projects']]
      : [['contact', 'Contact us'], ['home', 'Back to Home'], ...(page === 'projects' ? [] : [['projects', 'Back to Project ']])]
  return <footer className={
    page === 'home' ? 'px-5 pt-2 pb-24'
      : page === 'contact' ? 'px-5 pt-[68px] pb-16'
        : page === 'projects' ? 'mx-auto w-[min(832px,calc(100%-48px))] border-t border-rule px-2 pt-12 pb-[120px]'
          : 'border-t border-rule px-5 pt-10 pb-[86px]'
  }>
    {page !== 'contact' && <p className="text-center text-xl leading-7 mb-8">{tagline}</p>}
    <nav aria-label="Page links" className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-semibold font-[600] leading-6">
      {items.map(([dest, text]) => <MagneticLink key={dest} href={`#/${dest}`}><span className={underline}>{text}</span></MagneticLink>)}
    </nav>
  </footer>
}

function Marquee() {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const first = useRef<HTMLDivElement>(null)
  const rate = useRef({ value: 1 })
  const offset = useRef(0)
  const distance = useRef(0)
  const hovered = useRef(false)
  const drag = useRef<{ id: number; x: number; start: number } | null>(null)
  const render = useRef<((value: number) => void) | null>(null)

  function speed() {
    gsap.to(rate.current, { value: reduced || paused || drag.current ? 0 : hovered.current ? .12 : 1, duration: .65, ease: 'power3.out', overwrite: true })
  }

  useEffect(() => {
    const element = track.current
    const strip = first.current
    if (!element || !strip) return
    const move = gsap.quickSetter(element, 'x', 'px')
    const draw = (value: number) => {
      if (!distance.current) return
      offset.current = gsap.utils.wrap(0, distance.current, value)
      move(-distance.current - offset.current)
    }
    const measure = () => {
      const ratio = distance.current ? offset.current / distance.current : 0
      distance.current = strip.getBoundingClientRect().width
      draw(distance.current * ratio)
    }
    const observer = new ResizeObserver(measure)
    render.current = draw
    measure()
    observer.observe(strip)
    const tick = (_: number, delta: number) => {
      if (!reduced && !drag.current && viewport.current) draw(offset.current + Math.min(delta, 50) * .045 * rate.current.value)
    }
    gsap.ticker.add(tick)
    return () => { observer.disconnect(); gsap.ticker.remove(tick); gsap.killTweensOf(rate.current); render.current = null }
  }, [reduced])
  useEffect(speed, [paused, reduced])

  function end(id: number) {
    if (drag.current?.id !== id) return
    drag.current = null
    speed()
  }

  return <section aria-label="Architectural portfolio showcase" className="relative h-[clamp(285px,40vw,576px)] overflow-clip">
    <div ref={viewport} className="absolute top-[40.84px] bottom-0 left-[7.2917%] right-[4.5139%] cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing"
      onPointerEnter={event => { hovered.current = event.pointerType === 'mouse'; speed() }}
      onPointerLeave={() => { hovered.current = false; speed() }}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { id: event.pointerId, x: event.clientX, start: offset.current }
        speed()
      }}
      onPointerMove={event => {
        const held = drag.current
        if (held?.id === event.pointerId) render.current?.(held.start + held.x - event.clientX)
      }}
      onLostPointerCapture={event => end(event.pointerId)}
      onPointerUp={event => end(event.pointerId)} onPointerCancel={event => end(event.pointerId)}>
      <div className="flex w-max select-none" ref={track}>
        {[0, 1, 2].map(copy => <div key={copy} ref={copy === 0 ? first : undefined} aria-hidden={copy !== 1 ? true : undefined}
          className="flex shrink-0 gap-[clamp(24px,4.861vw,70px)] pr-[clamp(24px,4.861vw,70px)]">
          {deck.map(([file, alt]) => <div key={file} className="relative h-[clamp(220px,33.333vw,480px)] w-[clamp(275px,41.667vw,600px)] shrink-0 overflow-hidden rounded-2xl bg-[#f5f5f5]">
            <Photo file={file} alt={alt} className="size-full object-cover" />
          </div>)}
        </div>)}
      </div>
    </div>
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[100px] bg-[url('/assets/d01e61f578b7e647.svg')] bg-size-[100%_130px] bg-position-[center_-15px]" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] bg-[url('/assets/1d6f66b3cde2c25f.svg')] bg-size-[100%_100px] bg-no-repeat after:absolute after:inset-x-0 after:bottom-0 after:h-5 after:bg-white" />
    {!reduced && <button className="sr-only focus:not-sr-only focus:absolute focus:bottom-0 focus:left-5 focus:z-10 focus:min-h-11 focus:rounded-full focus:bg-white focus:px-4"
      onClick={() => setPaused(value => !value)}>{paused ? 'Play gallery motion' : 'Pause gallery motion'}</button>}
    <div className="absolute bottom-0 right-5 flex gap-2">
      {[['←', -1], ['→', 1]].map(([symbol, direction]) => <button key={symbol} className="sr-only focus:not-sr-only focus:size-11 focus:rounded-full focus:bg-white"
        aria-label={direction === 1 ? 'Next gallery image' : 'Previous gallery image'}
        onClick={() => render.current?.(offset.current + Number(direction) * distance.current / deck.length)}>{symbol}</button>)}
    </div>
  </section>
}

function Parallax({ image, alt, className = '', travel = 32 }: { image: ImageSlot; alt?: string; className?: string; travel?: number }) {
  const reduced = useReducedMotion()
  const target = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, .45, 1], [0, 0, travel])
  const scale = useTransform(y, offset => 1 + Math.abs(offset) * 2 / Math.max(1, target.current?.clientHeight ?? 1))
  return <div ref={target} className={`absolute inset-0 overflow-hidden ${className}`}>
    <motion.div className="absolute inset-0" style={reduced ? undefined : { y, scale }}>
      <Slot image={image} alt={alt} />
    </motion.div>
  </div>
}

function Home() {
  const reduced = useReducedMotion()
  return <main data-node-id="2068:1147" className="mx-auto max-w-[1440px]">
    <div className="overflow-clip px-4 pt-16 pb-1 text-center">
      <motion.h1 initial={reduced ? false : { y: '106%' }} animate={{ y: 0 }} transition={{ duration: reduced ? 0 : .8, ease }}
        className="font-semibold font-[600] text-[clamp(34px,6.111vw,88px)] leading-none tracking-[-2.2px]">PORTFOLIO DESIGN</motion.h1>
    </div>
    <Marquee />
    <section aria-label="About Kurnia Sandi" className="mx-auto max-w-[1024px] border-b border-rule px-6 pt-14 pb-11 lg:px-10 lg:pt-[100px]">
      <div className="grid items-center gap-8 md:grid-cols-[5fr_7fr] lg:w-[calc(100%+40px)] lg:grid-cols-[384px_1fr] lg:gap-12">
        <div className="relative aspect-[3/4] w-full max-w-96 overflow-hidden rounded-2xl bg-[#f5f5f5]">
          <Parallax image={{ file: portrait, label: 'Kurnia Sandi' }} travel={-18} />
        </div>
        <div>
          <Reveal><p className={`${label} font-medium font-[500]`}>{role}</p></Reveal>
          <Reveal i={1}><h2 className="mt-2 font-semibold font-[600] text-4xl leading-10 tracking-[-0.9px]">Kurnia Sandi</h2></Reveal>
          <Reveal i={2}><p className="mt-4 mb-8 text-lg leading-7">Interior Designer &amp; Architectural Drafter experienced in translating design concepts and 3D models into precise 2D working drawings (DED, shop drawings, and as-built drawings). Proficient in AutoCAD, SketchUp, and SketchUp LayOut for accurate technical documentation, while actively exploring UI/UX Design to expand my creative approach into digital interfaces.</p></Reveal>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-5 border-t border-rule pt-[25px]">
            <Reveal i={3} className="min-h-[60px] transition-colors hover:bg-[#f5f5f5]"><dt className={label}>DISCIPLINE</dt><dd className="mt-1 font-medium font-[500] text-sm leading-5">Architectural &amp; Interior Design</dd></Reveal>
            <Reveal i={4} className="min-h-[60px] transition-colors hover:bg-[#f5f5f5]"><dt className={label}>PORTFOLIO FOCUS</dt><dd className="mt-1 font-medium font-[500] text-sm leading-5">Private Residences, Commercial<br className="hidden lg:block" /> Spaces &amp; Landscape</dd></Reveal>
            <Reveal i={5} className="col-span-2 transition-colors hover:bg-[#f5f5f5]"><dt className={label}>BACKGROUND</dt><dd className="mt-[3.375px] text-sm leading-[22.75px] text-[#404040]"><strong className="font-bold font-[700]">Best Graduate</strong> in <strong className="font-bold font-[700]">Building Modeling and Information Design (DPIB)</strong> from <strong className="font-bold font-[700]">SMKN 1 Gunungguruh</strong> (2024), with a strong foundation in technical drafting, 3D modeling, and rendering using <strong className="font-bold font-[700]">AutoCAD</strong>, <strong className="font-bold font-[700]">SketchUp</strong>, and <strong className="font-bold font-[700]">Enscape</strong>.</dd></Reveal>
          </dl>
        </div>
      </div>
    </section>
    <Footer page="home" />
  </main>
}

function ProjectCard({ project, i, list, ref }: { project: (typeof projects)[number]; i: number; list: boolean; ref?: Ref<HTMLElement> }) {
  const reduced = useReducedMotion()
  const title = project.id === 'dry-garden' ? 'Dry Garden' : project.title
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [hover, setHover] = useState(false)
  return <motion.article ref={ref} layout={!reduced} transition={{ layout: { duration: .55, ease } }}
    exit={reduced ? undefined : { opacity: 0, transition: { duration: .2 } }} className="min-w-0">
    <Reveal i={i % 3}>
      <motion.a href={`#/${project.id}`} aria-label={`View Project: ${title}`} whileTap={reduced ? undefined : { scale: .97 }}
        transition={spring} className={`group w-full rounded-2xl ${list ? 'flex items-center gap-4 border-b border-rule py-3 sm:gap-8' : 'flex flex-col gap-3'}`}>
        <motion.div layout={!reduced} className={`relative block overflow-hidden bg-[#f5f5f5] ${list ? 'aspect-[4/5] w-[68px] shrink-0 rounded-lg sm:w-24' : 'aspect-[4/5] w-full rounded-2xl'}`}
          onPointerEnter={event => { if (event.pointerType === 'mouse') setHover(true) }}
          onPointerLeave={() => setHover(false)}
          onPointerMove={event => {
            const rect = event.currentTarget.getBoundingClientRect()
            x.set(gsap.utils.clamp(58, Math.max(58, rect.width - 58), event.clientX - rect.left))
            y.set(gsap.utils.clamp(24, rect.height - 24, event.clientY - rect.top))
          }}>
          <div className="absolute inset-0 transition-transform duration-[600ms] ease-architecture motion-safe:group-hover:scale-[1.06] motion-safe:group-focus-visible:scale-[1.06]">
            <Slot image={project.index ?? { ...project.hero, fit: 'cover' }} alt="" />
          </div>
          <AnimatePresence>
            {hover && !list && !reduced && <motion.span aria-hidden="true" style={{ x, y }} className="pointer-events-none absolute top-0 left-0 z-10 whitespace-nowrap"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <span className="block -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink px-3.5 py-2.5 font-medium font-[500] text-sm text-white">View Project ↗</span>
            </motion.span>}
          </AnimatePresence>
        </motion.div>
        <motion.div layout="position" className="min-w-0">
          <h2 className="font-medium font-[500] text-lg leading-7 transition-transform duration-300 ease-architecture motion-safe:group-hover:-translate-y-0.5">{title}</h2>
          <p className={caption}>{project.location}</p>
        </motion.div>
      </motion.a>
    </Reveal>
  </motion.article>
}

function ProjectIndex({ filtered, list, setFilter, setList }: { filtered: boolean; list: boolean; setFilter: (v: boolean) => void; setList: (v: boolean) => void }) {
  const reduced = useReducedMotion()
  // The landscape-only commission belongs in All; the other five are residential architecture/interiors.
  const visible = filtered ? projects.filter(project => project.id !== 'dry-garden') : projects
  return <main data-node-id="2018:1128" className="mx-auto max-w-[1440px] px-5 pt-28 sm:px-10">
    <h1 className={pageTitle}>Project Index</h1>
    <p className="mt-6 text-xl leading-7">Selected residential commissions shaped<br className="hidden sm:block" /> from first principles.</p>
    <LayoutGroup>
      <div className="mt-[48px] flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-rule pb-5">
        <div className="flex items-center gap-2" role="group" aria-label="Filter by typology">
          {['All (6)', 'Residences'].map((text, i) => {
            const active = filtered === Boolean(i)
            return <motion.button key={text} type="button" aria-pressed={active} onClick={() => setFilter(Boolean(i))}
              whileTap={reduced ? undefined : { scale: .96 }} className={`${hoverTarget} rounded-full px-4 py-2 font-medium font-[500] text-sm leading-5 ${active ? 'text-white' : 'text-[#525252]'}`}>
              {active && <motion.span layoutId={reduced ? undefined : 'filter-pill'} className="absolute inset-0 rounded-full bg-ink" transition={{ duration: .42, ease }} />}
              <span className="relative">{text}</span>
            </motion.button>
          })}
        </div>
        <div className="flex items-center gap-4" role="group" aria-label="Layout view">
          {['Grid', 'Index List'].map((text, i) => <motion.button type="button" key={text} aria-pressed={list === Boolean(i)}
            onClick={() => setList(Boolean(i))} whileTap={reduced ? undefined : { scale: .96 }}
            className={`${hoverTarget} text-sm leading-5 ${list === Boolean(i) ? 'font-semibold font-[600] underline' : 'font-medium font-[500] text-caption'}`}>{text}</motion.button>)}
        </div>
      </div>
      <div className={`relative grid gap-x-6 ${list ? 'grid-cols-1' : 'grid-cols-1 gap-y-[clamp(24px,3vw,42px)] min-[420px]:grid-cols-2 md:grid-cols-3'}`}>
        <AnimatePresence initial mode="popLayout">
          {visible.map((project, i) => <ProjectCard key={project.id} project={project} i={i} list={list} />)}
        </AnimatePresence>
      </div>
      <span className="sr-only" role="status">{visible.length} projects</span>
    </LayoutGroup>
    <div className="mt-2"><Footer page="projects" /></div>
  </main>
}

const count = (number: number) => `${number}`.padStart(2, '0')

function Detail({ project, open }: { project: (typeof projects)[number]; open: (images: ImageSlot[], index: number) => void }) {
  const reduced = useReducedMotion()
  const images = [project.hero, ...project.gallery]
  const specs = [['LOCATION', project.location], ['TYPOLOGY', 'Private Residence'], ['FLOOR AREA', project.area], ['COMPLETED', project.year]]
  const garden = project.id === 'dry-garden'
  return <main data-node-id={project.node} className="mx-auto max-w-[1440px]">
    <div className="ml-[max(20px,7.292%)] mr-[max(20px,9.375%)] flex flex-col gap-[clamp(36px,4.31vw,62px)] pt-[73px]">
      <section>
        <h1 className={pageTitle}>{project.title}</h1>
        <p className="mt-6 mb-10 text-xl leading-7">{project.intro[0]}<br className="hidden xl:block" /> {project.intro[1]}</p>
        <dl className="grid max-w-[1024px] grid-cols-2 gap-6 border-t border-rule pt-[25px] md:grid-cols-4">
          {specs.map(([term, value]) => <div key={term}><dt className={label}>{term}</dt><dd className="mt-1 font-medium font-[500] text-sm leading-5">{value}</dd></div>)}
        </dl>
      </section>
      <figure>
        <p className={`${caption} mb-3`}>{project.heroLabel ?? project.hero.label}</p>
        <motion.button type="button" onClick={() => open(images, 0)} aria-label={`Inspect ${project.hero.label}`}
          className="relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-2xl bg-[#f5f5f5]" whileTap={reduced ? undefined : { scale: .99 }}>
          <Parallax image={project.hero} />
        </motion.button>
        <figcaption className={`${caption} mt-[clamp(36px,4.31vw,62px)] flex justify-between`}><span>{project.hero.label}</span><span>01/ {count(images.length)}</span></figcaption>
      </figure>
      <section className="grid gap-8 lg:min-h-[280px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12" aria-label="Architectural brief and specifications">
        <Reveal>
          <h2 className={heading}>{project.heading}</h2>
          <p className="mt-4 text-lg leading-7">{garden ? <>The modern minimalist <strong className="font-bold font-[700]">Dry Garden</strong>{project.story.slice('The modern minimalist Dry Garden'.length)}</> : project.story}</p>
        </Reveal>
        <div className="border-rule lg:border-l lg:pl-10">
          <Reveal><h3 className={`${caption} mb-4 font-semibold font-[600] tracking-[0.7px]`}>MATERIAL PALETTE</h3></Reveal>
          <dl>
            {project.materials.map(([term, value], i) => <Reveal key={term} i={i} className="flex justify-between gap-3 border-rule py-3 text-base leading-6 not-first:border-t">
              <dt className="text-caption">{term}</dt><dd className="text-right font-medium font-[500]">{value}</dd>
            </Reveal>)}
          </dl>
        </div>
      </section>
      <section aria-label="Gallery">
        <div className="mb-[26px] flex items-baseline justify-between border-b border-rule pb-[17px]"><h2 className={heading}>Gallery</h2><p className={caption}>{images.length} Photographs</p></div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:gap-y-6">
          {project.gallery.map((image, i) => <Reveal key={image.file} i={image.wide ? 0 : i % 2}
            className={`${image.wide ? 'col-span-2' : 'col-span-2 sm:col-span-1'} ${!garden && i === 0 ? 'lg:mb-[31px]' : ''} ${project.id === 'neta-house' && i === 1 ? 'lg:mb-[51px]' : ''}`}>
            <figure>
              <motion.button type="button" aria-label={`Inspect ${image.label}`} onClick={() => open(images, i + 1)} whileTap={reduced ? undefined : { scale: .99 }}
                className={`relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-[#f5f5f5] ${image.wide ? 'aspect-video' : 'aspect-[4/5]'}`}><Slot image={image} /></motion.button>
              <figcaption className={`${caption} mt-3 flex justify-between gap-2`}><span>{image.label}</span><span className="whitespace-nowrap">{count(i + 2)} / {count(images.length)}</span></figcaption>
            </figure>
          </Reveal>)}
        </div>
      </section>
    </div>
    <div className="mt-24 lg:mt-[142px]"><Footer page={project.id} /></div>
  </main>
}

function Contact() {
  return <main data-node-id="2068:335" className="mx-auto min-h-[max(1024px,100dvh)] max-w-[1440px] pt-[100px]">
    <section className="mx-auto grid max-w-[1024px] items-start gap-8 border-b border-rule px-6 pb-[43px] sm:grid-cols-[minmax(0,384px)_1fr] sm:gap-[clamp(36px,10.7vw,154px)] lg:px-10">
      <Reveal className="relative aspect-[3/4] w-full max-w-96 overflow-hidden rounded-2xl bg-[#f5f5f5]">
        <Photo file={portrait} alt="Kurnia Sandi" className="absolute inset-0 size-full object-cover" />
      </Reveal>
      <div className="min-w-0 sm:pt-[74px]">
        <Reveal i={1}><p className={`${label} font-medium font-[500]`}>{role}</p><h1 className="font-semibold font-[600] text-4xl leading-10 tracking-[-0.9px]">Kurnia Sandi</h1></Reveal>
        {[
          ['50a4dd8b6c07a753.png', 'inboxkurniasandi@gmail.com', 'mailto:inboxkurniasandi@gmail.com', 'Email'],
          ['4db8ca88c51883df.png', '+62 838 9833 2549', 'https://wa.me/623898332549', 'WhatsApp'],
        ].map(([file, text, href, name], i) => <Reveal key={file} i={i + 2} className={i ? 'mt-[18px]' : 'mt-[23px]'}>
          <MagneticLink href={href} ariaLabel={`${name}: ${text}`} className="max-w-full flex-col items-start! font-medium font-[500] text-sm leading-5">
            <span className="relative block size-[50px]"><Photo file={file} alt="" className="absolute inset-0 size-full object-cover" /></span>
            <span className={`${underline} break-all`}>{text}</span>
          </MagneticLink>
        </Reveal>)}
      </div>
    </section>
    <Footer page="contact" />
  </main>
}

function Modal({ children, close, label: name }: { children: ReactNode; close: () => void; label: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    const previous = document.activeElement
    dialog?.showModal()
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.documentElement.style.overflow = overflow
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={ref} aria-label={name} onCancel={event => { event.preventDefault(); close() }}
    className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-inherit backdrop:bg-transparent">
    {children}
  </dialog>
}

function Menu({ page, close, closing }: { page: string; close: () => void; closing: boolean }) {
  const reduced = useReducedMotion()
  return <Modal label="Main navigation" close={close}>
    <motion.div id="portfolio-menu" className="flex h-full flex-col items-center justify-center overflow-y-auto bg-white p-6"
      initial={reduced ? false : { clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: closing ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)' }} transition={{ duration: reduced ? 0 : .55, ease }}>
      <button type="button" aria-label="Close menu" onClick={close} autoFocus
        className="absolute top-5 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full">
        <span aria-hidden="true" className="absolute h-[1.5px] w-6 rotate-45 bg-ink" /><span aria-hidden="true" className="absolute h-[1.5px] w-6 -rotate-45 bg-ink" />
      </button>
      <nav aria-label="Portfolio pages" className="flex flex-col items-center gap-5 text-center">
        {[['home', 'Home & About'], ['projects', 'Project Index'], ['contact', 'Contact us']].map(([id, text], index) =>
          <div key={id} className="overflow-hidden p-1">
            <motion.div initial={reduced ? false : { y: '100%', opacity: 0 }}
              animate={closing ? { y: '100%', opacity: 0 } : { y: '0%', opacity: 1 }}
              transition={{ duration: reduced ? 0 : .54, ease, delay: reduced || closing ? 0 : .13 + index * .085 }}>
              <MagneticLink href={`#/${id}`} onClick={close} current={page === id}
                className="font-semibold font-[600] text-[clamp(38px,7vw,88px)] leading-[1.05] tracking-[-0.04em]"><span className={underline}>{text}</span></MagneticLink>
            </motion.div>
          </div>)}
      </nav>
    </motion.div>
  </Modal>
}

type Viewer = { images: ImageSlot[]; index: number }

function Lightbox({ viewer, change, close }: { viewer: Viewer; change: (index: number) => void; close: () => void }) {
  const reduced = useReducedMotion()
  const [zoom, setZoom] = useState(1)
  const stage = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const { images, index } = viewer
  const image = images[index]
  const button = 'inline-grid min-h-11 min-w-11 place-items-center rounded-full border border-white/40 px-3 leading-5 hover:bg-white hover:text-ink disabled:opacity-50'
  const step = (delta: number) => { change((index + delta + images.length) % images.length); setZoom(1); x.set(0); y.set(0) }
  const magnify = (delta: number) => {
    const next = Math.max(1, Math.min(4, zoom + delta))
    setZoom(next)
    const bounds = stage.current?.getBoundingClientRect()
    const fit = (value: number, span: number) => gsap.utils.clamp(-span * (next - 1) / 2, span * (next - 1) / 2, value)
    x.set(fit(x.get(), bounds?.width ?? 0)); y.set(fit(y.get(), bounds?.height ?? 0))
  }
  const pan = (dx: number, dy: number) => {
    const bounds = stage.current?.getBoundingClientRect()
    if (!bounds) return
    const limit = (span: number) => span * (zoom - 1) / 2
    x.set(gsap.utils.clamp(-limit(bounds.width), limit(bounds.width), x.get() + dx))
    y.set(gsap.utils.clamp(-limit(bounds.height), limit(bounds.height), y.get() + dy))
  }
  return <Modal label="Project image viewer" close={close}>
    <motion.div data-lenis-prevent className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto] bg-ink p-3 text-white sm:p-6"
      initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .24 }}
      onKeyDown={event => {
        if (event.key === '+' || event.key === '=') magnify(.5)
        else if (event.key === '-') magnify(-.5)
        else if (event.key === 'ArrowLeft') { if (zoom > 1) pan(48, 0); else step(-1) }
        else if (event.key === 'ArrowRight') { if (zoom > 1) pan(-48, 0); else step(1) }
        else if (event.key === 'ArrowUp' && zoom > 1) pan(0, 48)
        else if (event.key === 'ArrowDown' && zoom > 1) pan(0, -48)
        else return
        event.preventDefault()
      }}>
      <div className="flex justify-end gap-2 pb-3">
        <button type="button" className={button} aria-label="Zoom out" disabled={zoom <= 1} onClick={() => magnify(-.5)}>−</button>
        <button type="button" className={button} aria-label="Zoom in" disabled={zoom >= 4} onClick={() => magnify(.5)}>+</button>
        <button type="button" className={button} aria-label="Close image viewer" autoFocus onClick={close}>×</button>
      </div>
      <div ref={stage} className="relative min-h-0 overflow-hidden" onDoubleClick={() => magnify(zoom > 1 ? 1 - zoom : 1)}>
        <motion.div key={image.file} className={`absolute inset-0 touch-none ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
          drag={zoom > 1} dragMomentum={false} dragElastic={0} dragConstraints={{
            left: -(stage.current?.clientWidth ?? 0) * (zoom - 1) / 2, right: (stage.current?.clientWidth ?? 0) * (zoom - 1) / 2,
            top: -(stage.current?.clientHeight ?? 0) * (zoom - 1) / 2, bottom: (stage.current?.clientHeight ?? 0) * (zoom - 1) / 2,
          }} style={{ x, y }} animate={{ scale: zoom }} transition={reduced ? { duration: 0 } : spring}>
          <Photo file={image.file} alt={image.label} className="pointer-events-none size-full select-none object-contain" />
        </motion.div>
      </div>
      <div className="flex items-center justify-between gap-4 pt-3">
        <button type="button" className={button} aria-label="Previous image" onClick={() => step(-1)}>←</button>
        <p className="text-center text-sm" role="status">{image.label} · {count(index + 1)} / {count(images.length)}</p>
        <button type="button" className={button} aria-label="Next image" onClick={() => step(1)}>→</button>
      </div>
    </motion.div>
  </Modal>
}

function currentPage() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return hash === 'projects' || hash === 'contact' || projects.some(project => project.id === hash) ? hash : 'home'
}

function Page({ page, lenis, children, reduced }: { page: string; lenis: React.RefObject<Lenis | null>; children: ReactNode; reduced: boolean }) {
  const main = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (lenis.current) { lenis.current.resize(); lenis.current.scrollTo(0, { immediate: true, force: true }) }
    else window.scrollTo(0, 0)
    if (window.location.hash) main.current?.focus({ preventScroll: true })
    document.title = projects.find(project => project.id === page)?.title ?? (page === 'projects' ? 'Project Index' : page === 'contact' ? 'Kurnia Sandi — Contact' : 'Portfolio Design')
  }, [page, lenis])
  return <motion.div ref={main} tabIndex={-1} className="min-h-dvh origin-top outline-none"
    initial={reduced ? false : { opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : .65, ease } }}
    exit={{ opacity: 0, scale: reduced ? 1 : .98, transition: { duration: reduced ? 0 : .24, ease } }}>
    {children}
  </motion.div>
}

export default function App() {
  const reduced = Boolean(useReducedMotion())
  const [page, setPage] = useState(currentPage)
  const [menu, setMenu] = useState<'open' | 'closing' | null>(null)
  const [viewer, setViewer] = useState<Viewer | null>(null)
  const [filtered, setFiltered] = useState(false)
  const [list, setList] = useState(false)
  const lenis = useRef<Lenis | null>(null)
  const project = projects.find(item => item.id === page)
  const overlay = Boolean(menu || viewer)
  const closeMenu = () => setMenu(reduced ? null : 'closing')

  useEffect(() => {
    const sync = () => { setPage(currentPage()); setViewer(null); setMenu(value => value === 'open' ? null : value) }
    const original = history.scrollRestoration
    history.scrollRestoration = 'manual'
    window.addEventListener('hashchange', sync)
    return () => { window.removeEventListener('hashchange', sync); history.scrollRestoration = original }
  }, [])

  useEffect(() => {
    if (reduced) return
    const scroll = new Lenis({ lerp: .08, smoothWheel: true, syncTouch: false, autoRaf: true })
    lenis.current = scroll
    return () => { scroll.destroy(); lenis.current = null }
  }, [reduced])
  useEffect(() => {
    if (overlay) lenis.current?.stop()
    else lenis.current?.start()
  }, [overlay, reduced])
  useEffect(() => {
    if (menu !== 'closing') return
    const timeout = window.setTimeout(() => setMenu(null), 560)
    return () => window.clearTimeout(timeout)
  }, [menu])

  return <MotionConfig reducedMotion="user">
    <header className={`fixed inset-x-0 top-0 z-30 mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-10 ${page !== 'home' && page !== 'contact' ? 'bg-[#ffffffe6] backdrop-blur-[4px]' : ''}`}>
      <MagneticLink href={project ? '#/projects' : '#/home'} ariaLabel={project ? 'Project Index' : 'Home'} className="after:absolute after:-inset-x-2 after:-inset-y-2">
        <span className="relative block size-7"><Photo file={logo} alt="" className="block" /></span>
      </MagneticLink>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.button type="button" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={Boolean(menu)} aria-controls={menu ? 'portfolio-menu' : undefined}
          onClick={() => setMenu('open')} whileTap={reduced ? undefined : { scale: .96 }} transition={spring}
          className="group flex size-11 flex-col items-center justify-center gap-[5px] rounded-full">
          <span className="block h-[1.5px] w-6 rounded-full bg-ink transition-transform motion-safe:group-hover:-translate-y-0.5" />
          <span className="block h-[1.5px] w-6 rounded-full bg-ink transition-transform motion-safe:group-hover:translate-y-0.5" />
        </motion.button>
      </div>
      {page !== 'contact' && <MagneticLink href="#/contact" className={inkPill}>Contact us</MagneticLink>}
    </header>
    <AnimatePresence initial={false} mode="wait">
      <Page key={page} page={page} reduced={reduced} lenis={lenis}>
        {page === 'home' ? <Home /> : page === 'projects' ? <ProjectIndex filtered={filtered} list={list} setFilter={setFiltered} setList={setList} />
          : page === 'contact' ? <Contact /> : project && <Detail project={project} open={(images, index) => setViewer({ images, index })} />}
      </Page>
    </AnimatePresence>
    {menu && <Menu page={page} close={closeMenu} closing={menu === 'closing'} />}
    {viewer && <Lightbox viewer={viewer} close={() => setViewer(null)} change={index => setViewer({ ...viewer, index })} />}
  </MotionConfig>
}
