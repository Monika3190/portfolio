import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Magnetic from './Magnetic'
import Clock from './Clock'
import { useLenis, useScrollTo } from '../hooks/SmoothScroll'
import { profile } from '../data/profile'
import { LinkedinIcon, GithubIcon } from './Icons'
import { ease } from './Reveal'

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

/** Hook: go to a home-page section from anywhere. */
export function useGoToSection() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const scrollTo = useScrollTo()
  return (id) => {
    if (pathname === '/') scrollTo(`#${id}`)
    else navigate('/', { state: { scrollTo: id } })
  }
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const lenis = useLenis()
  const go = useGoToSection()
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 200 && !open)
    setScrolled(v > 40)
  })

  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis])

  useEffect(() => setOpen(false), [pathname])

  const handle = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    // wait a frame so Lenis is restarted before scrolling
    requestAnimationFrame(() => go(id))
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled && !open ? 'bg-ink/70 backdrop-blur-md' : ''}`}
      >
        <nav aria-label="Primary" className="container-x flex h-20 items-center justify-between">
          <Link to="/" onClick={(e) => { if (pathname === '/') { e.preventDefault(); go('top') } }} className="group flex items-center gap-3" aria-label="Monika Uke — home">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-paper font-extrabold tracking-tighter text-ink transition-colors group-hover:bg-accent">
              MU
            </span>
            <span className="hidden text-sm font-semibold leading-tight sm:block">
              Monika Uke
              <span className="block font-mono text-[10px] font-normal uppercase tracking-widest text-mute">Frontend · React</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.slice(0, 5).map((l) => (
              <li key={l.id}>
                <a href={`/#${l.id}`} onClick={handle(l.id)} className="group relative px-3 py-2 text-sm text-paper/80 transition-colors hover:text-paper">
                  <span className="relative inline-block overflow-hidden">
                    <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{l.label}</span>
                    <span className="absolute left-0 top-full block text-accent transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{l.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="label hidden md:inline">
              {profile.location} · <Clock tz={profile.timezone} />
            </span>
            <Magnetic>
              <a href="/#contact" onClick={handle('contact')} className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink sm:inline-flex">
                Let’s talk
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-overlay"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-line bg-ink-2 lg:hidden"
            >
              <span className={`absolute h-[1.5px] w-5 bg-paper transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-1'}`} />
              <span className={`absolute h-[1.5px] w-5 bg-paper transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-1'}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.8, ease }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink-2 pt-28 pb-10"
          >
            <ul className="container-x space-y-1">
              {navLinks.map((l, i) => (
                <li key={l.id} className="overflow-hidden">
                  <motion.a
                    href={`/#${l.id}`}
                    onClick={handle(l.id)}
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ duration: 0.7, ease, delay: 0.15 + i * 0.05 }}
                    className="display group flex items-baseline gap-4 text-[clamp(2.6rem,11vw,5rem)] hover:text-accent"
                  >
                    <span className="font-mono text-sm font-normal text-mute">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
              className="container-x flex flex-wrap items-center gap-4"
            >
              <a href={`mailto:${profile.email}`} className="chip">{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="chip"><LinkedinIcon width={14} height={14} /> LinkedIn <ArrowUpRight size={14} /></a>
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noreferrer" className="chip"><GithubIcon width={14} height={14} /> GitHub <ArrowUpRight size={14} /></a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
