import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { principles } from '../data/profile'
import { useReducedMotionPref } from '../hooks/useMediaQuery'

const tones = ['bg-ink-2', 'bg-ink-3', 'bg-[#1b2842]', 'bg-accent text-ink']

/** Sticky cards that stack and recede as you scroll. */
function Card({ item, i, total, progress }) {
  const reduced = useReducedMotionPref()
  const start = i / total
  const scale = useTransform(progress, [start, 1], [1, reduced ? 1 : 1 - (total - i) * 0.04])
  const isLast = i === total - 1
  return (
    <div className="sticky top-24 flex h-[78svh] items-start justify-center md:top-28" style={{ paddingTop: `${i * 18}px` }}>
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className={`relative flex h-[min(560px,64svh)] w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-line p-7 md:p-12 ${tones[i % tones.length]}`}
      >
        <div className="flex items-start justify-between gap-6">
          <span className={`shrink-0 whitespace-nowrap font-mono text-sm ${isLast ? 'text-ink/60' : 'text-accent'}`}>{item.no} / 0{total}</span>
          <ul className="hidden flex-wrap justify-end gap-2 sm:flex">
            {item.tags.map((t) => (
              <li key={t} className={`chip ${isLast ? 'border-ink/25 text-ink' : ''}`}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="grid items-end gap-6 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <h3 className="display text-[clamp(2.2rem,5.5vw,5.2rem)]">{item.title}</h3>
          <p className={`text-base leading-relaxed md:text-lg ${isLast ? 'text-ink/80' : 'text-paper/75'}`}>{item.body}</p>
        </div>
        <span aria-hidden="true" className={`pointer-events-none absolute -bottom-10 -right-4 display text-[16rem] leading-none md:text-[22rem] ${isLast ? 'text-ink/10' : 'text-white/[0.03]'}`}>
          {item.no}
        </span>
      </motion.article>
    </div>
  )
}

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section id="process" aria-labelledby="process-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading index="04" label="How I work" title="From workflow" italic="to production." id="process-title" />
        <div ref={ref} className="relative">
          {principles.map((p, i) => (
            <Card key={p.no} item={p} i={i} total={principles.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  )
}
