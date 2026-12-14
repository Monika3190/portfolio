import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { experience } from '../data/profile'
import { ease } from '../components/Reveal'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading index="05" label="Experience" title="Where I’ve" italic="shipped." id="experience-title" />

        <ol ref={ref} className="relative ml-2 md:ml-0">
          <div aria-hidden="true" className="absolute left-0 top-2 bottom-2 w-px bg-line md:left-[calc(25%-0.5px)]">
            <motion.div style={{ scaleY: line }} className="h-full w-px origin-top bg-accent" />
          </div>
          {experience.map((e, i) => (
            <motion.li
              key={e.company}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.9, ease }}
              className="group relative grid gap-4 pb-16 pl-8 md:grid-cols-[25%_1fr] md:gap-0 md:pl-0"
            >
              <span aria-hidden="true" className="absolute left-[-5px] top-2 h-[11px] w-[11px] rounded-full border-2 border-accent bg-ink transition-colors group-hover:bg-accent md:left-[calc(25%-5.5px)]" />
              <div className="md:pr-12 md:text-right">
                <p className="font-mono text-sm text-accent">{e.period}</p>
                <p className="label mt-2">{e.place}</p>
              </div>
              <div className="md:pl-12">
                <h3 className="text-[clamp(1.6rem,3vw,2.6rem)] font-bold leading-tight tracking-[-0.03em]">
                  {e.role} <span className="serif-i font-normal text-paper/60">at</span> {e.company}
                </h3>
                <p className="mt-2 text-paper/60">{e.project}</p>
                <ul className="mt-6 space-y-2.5">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-paper/80">
                      <span aria-hidden="true" className="mt-[0.65em] h-px w-4 shrink-0 bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {e.tech.map((t) => (
                    <li key={t} className="chip text-paper/70">{t}</li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
