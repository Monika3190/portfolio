import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeading from '../components/SectionHeading'
import Mockup from '../mockups'
import Ph from '../components/Ph'
import Tilt from '../components/Tilt'
import Scramble from '../components/Scramble'
import { Reveal, ease } from '../components/Reveal'
import { projects } from '../data/projects'
import { useMediaQuery, useReducedMotionPref } from '../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

function ProjectMeta({ p }) {
  return (
    <>
      <div className="flex items-center gap-4">
        <span className="font-mono text-sm" style={{ color: p.accent }}>{p.index}</span>
        <span className="h-px w-10 bg-line" />
        <Scramble className="label" text={p.kicker} />
      </div>
      <h3 className="display mt-6 text-[clamp(2.4rem,4.6vw,4.8rem)]">{p.title}</h3>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/75">{p.summary}</p>
      <dl className="mt-8 grid max-w-md grid-cols-2 gap-6 text-sm">
        <div>
          <dt className="label mb-1">Role</dt>
          <dd>{p.role}</dd>
        </div>
        {(p.company || p.type) && (
          <div>
            <dt className="label mb-1">{p.company ? 'Company' : 'Type'}</dt>
            <dd><Ph>{p.company || p.type}</Ph></dd>
          </div>
        )}
      </dl>
      <ul className="mt-8 flex max-w-md flex-wrap gap-2" aria-label="Technologies">
        {p.tech.slice(0, 5).map((t) => (
          <li key={t} className="chip">{t}</li>
        ))}
      </ul>
      <Link
        to={`/work/${p.slug}`}
        className="group mt-10 inline-flex items-center gap-3 rounded-full border border-paper/25 py-2 pl-6 pr-2 font-semibold transition-colors hover:border-transparent hover:text-ink"
        style={{ '--acc': p.accent }}
        onMouseEnter={(e) => (e.currentTarget.style.background = p.accent)}
        onMouseLeave={(e) => (e.currentTarget.style.background = '')}
      >
        View Case Study
        <span className="grid h-10 w-10 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight size={18} />
        </span>
      </Link>
    </>
  )
}

/** Desktop: pinned horizontal scroll driven by GSAP ScrollTrigger. */
function HorizontalShowcase() {
  const section = useRef(null)
  const track = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const distance = () => track.current.scrollWidth - window.innerWidth
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
      // Layered movement inside each panel
      gsap.utils.toArray('[data-depth]', track.current).forEach((el) => {
        const d = parseFloat(el.dataset.depth) || 1
        gsap.fromTo(
          el,
          { xPercent: 12 * d },
          {
            xPercent: -12 * d,
            ease: 'none',
            scrollTrigger: { trigger: el.closest('[data-panel]'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          },
        )
      })
      gsap.utils.toArray('[data-panel-title]', track.current).forEach((el) => {
        gsap.from(el, {
          opacity: 0.15,
          x: 120,
          ease: 'none',
          scrollTrigger: { trigger: el.closest('[data-panel]'), containerAnimation: tween, start: 'left 95%', end: 'left 35%', scrub: true },
        })
      })
      // Progress bar
      gsap.to('[data-work-progress]', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
      })
    }, section)
    // Fonts can change widths after load
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => ctx.revert()
  }, [])

  return (
    <div ref={section} className="relative h-[100svh] overflow-hidden">
      <div ref={track} className="flex h-full w-max items-center will-change-transform">
        <div className="flex h-full w-[38vw] shrink-0 flex-col justify-center pl-[clamp(1.25rem,4vw,3.5rem)] pr-16">
          <p className="label mb-6">Scroll →</p>
          <p className="display text-[clamp(3rem,6vw,6rem)]">
            Three <span className="serif-i text-accent">problems,</span>
            <br />
            three builds.
          </p>
          <p className="mt-8 max-w-sm text-paper/70">
            Real workflows — safety compliance, inventory ordering, and concurrent document access.
          </p>
        </div>
        {projects.map((p) => (
          <article
            key={p.slug}
            data-panel
            aria-labelledby={`p-${p.slug}`}
            className="relative grid h-full w-[92vw] shrink-0 grid-cols-[1fr_1.15fr] items-center gap-12 border-l border-line px-16 xl:w-[86vw]"
          >
            <span
              aria-hidden="true"
              className="text-outline pointer-events-none absolute -top-6 right-10 display text-[22vw] leading-none opacity-40"
            >
              {p.index}
            </span>
            <div data-panel-title id={`p-${p.slug}`} className="relative z-10">
              <ProjectMeta p={p} />
            </div>
            <Link to={`/work/${p.slug}`} data-cursor="Open" aria-label={`Open ${p.title} case study`} className="relative block">
              <Tilt glow={`${p.accent}26`}>
                <Mockup type={p.mockup} />
              </Tilt>
            </Link>
          </article>
        ))}
        <div className="flex h-full w-[50vw] shrink-0 flex-col justify-center border-l border-line px-16">
          <p className="display text-[clamp(2.5rem,5vw,5rem)]">
            Want the <span className="serif-i text-accent">details?</span>
          </p>
          <p className="mt-6 max-w-sm text-paper/70">Each case study breaks down the problem, my contribution and how it was built.</p>
          <Link to={`/work/${projects[0].slug}`} className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-4 font-semibold text-ink">
            Start with case 01 <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
      <div className="container-x absolute inset-x-0 bottom-8">
        <div className="h-px w-full bg-line">
          <div data-work-progress className="h-px origin-left scale-x-0 bg-accent" />
        </div>
      </div>
    </div>
  )
}

/** Mobile / tablet / reduced motion: alternating vertical layouts with Framer reveals. */
function StackedShowcase() {
  return (
    <div className="container-x space-y-28 md:space-y-40">
      {projects.map((p, i) => (
        <article key={p.slug} aria-labelledby={`ps-${p.slug}`} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: i % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 1, ease }}
            className={i % 2 ? 'md:order-2' : ''}
          >
            <Link to={`/work/${p.slug}`} aria-label={`Open ${p.title} case study`} className="block">
              <Tilt glow={`${p.accent}26`}>
                <Mockup type={p.mockup} compact />
              </Tilt>
            </Link>
          </motion.div>
          <Reveal>
            <div id={`ps-${p.slug}`}>
              <ProjectMeta p={p} />
            </div>
          </Reveal>
        </article>
      ))}
    </div>
  )
}

export default function Work() {
  const wide = useMediaQuery('(min-width: 1024px) and (min-height: 600px)')
  const reduced = useReducedMotionPref()
  const horizontal = wide && !reduced

  return (
    <section id="work" aria-labelledby="work-title" className="relative pt-28 md:pt-40">
      <div className="container-x">
        <SectionHeading index="03" label={`Selected work (${String(projects.length).padStart(2, '0')})`} title="Selected" italic="work." id="work-title" className="!mb-10 md:!mb-16" />
      </div>
      {horizontal ? <HorizontalShowcase key="h" /> : <StackedShowcase key="s" />}
    </section>
  )
}
