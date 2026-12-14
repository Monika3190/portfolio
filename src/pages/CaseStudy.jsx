import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { getProject, projects } from '../data/projects'
import Mockup from '../mockups'
import Ph from '../components/Ph'
import Tilt from '../components/Tilt'
import LockDemo from '../components/LockDemo'
import { Reveal, RevealText, ease, fadeUp, staggerParent } from '../components/Reveal'
import { useReducedMotionPref } from '../hooks/useMediaQuery'
import { profile } from '../data/profile'
import NotFound from './NotFound'

function Block({ label, title, children }) {
  return (
    <section className="grid gap-6 border-t border-line py-14 md:grid-cols-[1fr_2fr] md:gap-16 md:py-20">
      <div>
        <p className="label text-accent">{label}</p>
        {title && <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em]">{title}</h2>}
      </div>
      <div>{children}</div>
    </section>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const p = getProject(slug)
  const hero = useRef(null)
  const reduced = useReducedMotionPref()
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '18%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.92])

  useEffect(() => {
    if (p) document.title = `${p.title} — Case study · ${profile.name}`
    return () => {
      document.title = `${profile.name} — Senior Frontend Developer | React.js Engineer`
    }
  }, [p])

  if (!p) return <NotFound />

  const i = projects.indexOf(p)
  const next = projects[(i + 1) % projects.length]

  return (
    <article className="pt-28" aria-labelledby="cs-title">
      <div ref={hero} className="container-x">
        <Link to="/" state={{ scrollTo: 'work' }} className="label inline-flex items-center gap-2 hover:text-accent">
          <ArrowLeft size={14} /> All work
        </Link>
        <div className="mt-10 flex items-center gap-4">
          <span className="font-mono text-sm" style={{ color: p.accent }}>Case {p.index}</span>
          <span className="h-px w-10 bg-line" />
          <span className="label">{p.kicker}</span>
        </div>
        <h1 id="cs-title" className="display mt-6 max-w-[14ch] text-[clamp(3rem,9vw,9rem)]">
          <RevealText text={p.title} inView={false} delay={0.3} />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.7 }}
          className="mt-8 max-w-2xl text-xl leading-relaxed text-paper/75"
        >
          {p.summary}
        </motion.p>

        <motion.dl
          variants={staggerParent(0.08, 0.8)}
          initial="hidden"
          animate="show"
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:auto-cols-fr md:grid-flow-col md:grid-cols-none"
        >
          {[
            ['Role', p.role],
            ['Company', p.company],
            ['Type', p.type],
            ['Timeline', p.year],
            ['Team', p.team],
          ]
            .filter(([, v]) => v)
            .map(([k, v]) => (
            <motion.div key={k} variants={fadeUp} className="bg-ink p-5">
              <dt className="label mb-2">{k}</dt>
              <dd className="text-sm"><Ph>{v}</Ph></dd>
            </motion.div>
          ))}
        </motion.dl>

        <motion.div style={{ y, scale }} className="mx-auto mt-16 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 0.6 }}>
            <Tilt max={5} glow={`${p.accent}26`}>
              <Mockup type={p.mockup} />
            </Tilt>
            <p className="label mt-3 text-center">Illustrative mockup — not production screenshots</p>
          </motion.div>
        </motion.div>
      </div>

      <div className="container-x mt-20">
        <Block label="My contribution" title="What I built">
          <ul className="space-y-4">
            {p.contribution.map((c) => (
              <Reveal as="li" key={c} y={20} className="flex gap-4 text-lg leading-relaxed text-paper/85">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-6 shrink-0" style={{ background: p.accent }} />
                <Ph>{c}</Ph>
              </Reveal>
            ))}
          </ul>
        </Block>

        <Block label="Challenges" title="The hard parts">
          <div className="grid gap-4 md:grid-cols-3">
            {p.challenges.map((c, idx) => (
              <Reveal key={c.title} delay={idx * 0.08} className="rounded-2xl border border-line bg-ink-2 p-6">
                <span className="font-mono text-xs" style={{ color: p.accent }}>0{idx + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{c.title}</h3>
                <p className="mt-3 text-paper/70">{c.body}</p>
              </Reveal>
            ))}
          </div>
        </Block>

        <Block label="Solution" title="How it works">
          <ol className="relative space-y-6 border-l border-line pl-8">
            {p.solution.map((s, idx) => (
              <Reveal as="li" key={s} y={20} className="relative text-lg leading-relaxed text-paper/85">
                <span className="absolute -left-[2.55rem] top-0.5 grid h-6 w-6 place-items-center rounded-full border border-line bg-ink font-mono text-[10px]" style={{ color: p.accent }}>
                  {idx + 1}
                </span>
                <Ph>{s}</Ph>
              </Reveal>
            ))}
          </ol>
        </Block>

        {p.slug === 'document-locking' && (
          <Block label="Try it" title="The workflow, live">
            <LockDemo />
          </Block>
        )}

        <Block label="Technologies" title="Stack">
          <ul className="flex flex-wrap gap-3">
            {p.tech.map((t) => (
              <li key={t} className="chip px-4 py-2 text-sm">{t}</li>
            ))}
          </ul>
        </Block>

        {p.outcome && (
        <Block label="Outcome">
          <p className="text-xl leading-relaxed text-paper/85">
            <Ph>{p.outcome}</Ph>
          </p>
        </Block>
        )}
      </div>

      <Link
        to={`/work/${next.slug}`}
        data-cursor="Next"
        className="group mt-10 block border-t border-line py-20 md:py-28"
      >
        <div className="container-x">
          <p className="label">Next case study</p>
          <p className="display mt-6 flex items-center justify-between gap-6 text-[clamp(2.4rem,8vw,8rem)] transition-colors duration-500 group-hover:text-accent">
            {next.shortTitle}
            <ArrowUpRight className="h-[0.8em] w-[0.8em] shrink-0 transition-transform duration-700 group-hover:rotate-45" />
          </p>
        </div>
      </Link>
    </article>
  )
}
