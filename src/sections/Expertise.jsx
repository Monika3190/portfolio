import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Marquee from '../components/Marquee'
import { skillGroups } from '../data/profile'
import { ease } from '../components/Reveal'

/** Accordion-style skill rows: giant type that opens to reveal staggered skill chips. */
export default function Expertise() {
  const [open, setOpen] = useState('frontend')

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading index="02" label="Expertise" title="The" italic="toolkit." id="expertise-title" />

        <div className="border-t border-line">
          {skillGroups.map((g, gi) => {
            const isOpen = open === g.id
            return (
              <div key={g.id} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`skills-${g.id}`}
                    onClick={() => setOpen(isOpen ? null : g.id)}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left md:gap-10 md:py-8"
                  >
                    <span className="label w-8">0{gi + 1}</span>
                    <span
                      className={`display text-[clamp(2.4rem,8vw,7rem)] transition-all duration-700 ease-out-expo ${
                        isOpen ? 'translate-x-2 text-accent' : 'text-outline group-hover:text-paper'
                      }`}
                    >
                      {g.title}
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="label hidden md:inline">{g.skills.length} skills</span>
                      <span className={`grid h-12 w-12 place-items-center rounded-full border border-line transition-transform duration-500 ${isOpen ? 'rotate-45 bg-accent text-ink' : ''}`}>
                        <Plus size={18} />
                      </span>
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`skills-${g.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-10 md:grid-cols-[auto_1fr] md:gap-10 md:pl-[4.5rem]">
                        <p className="max-w-xs text-paper/70">{g.blurb}</p>
                        <motion.ul
                          className="flex flex-wrap gap-2.5"
                          initial="hidden"
                          animate="show"
                          variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } }}
                        >
                          {g.skills.map((s) => (
                            <motion.li
                              key={s}
                              variants={{ hidden: { opacity: 0, y: 16, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease } } }}
                              whileHover={{ y: -4 }}
                              className="chip cursor-default bg-ink-2 px-4 py-2 text-sm hover:border-accent hover:text-accent"
                            >
                              {s}
                            </motion.li>
                          ))}
                        </motion.ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-28 -rotate-2 border-y border-line bg-accent py-5 text-ink">
        <Marquee
          items={['React.js', 'Redux Toolkit', 'TypeScript', 'Micro Frontends', 'Tailwind CSS', 'REST APIs', 'Jest', 'React Testing Library']}
          className="display text-[clamp(2rem,5vw,4rem)] [&_.text-accent]:text-ink"
          baseVelocity={-3}
        />
      </div>
    </section>
  )
}
