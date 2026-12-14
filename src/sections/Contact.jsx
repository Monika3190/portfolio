import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import Magnetic from '../components/Magnetic'
import { RevealText } from '../components/Reveal'
import Clock from '../components/Clock'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { profile } from '../data/profile'
import { useScrollTo } from '../hooks/SmoothScroll'
import { useReducedMotionPref } from '../hooks/useMediaQuery'

export default function Contact() {
  const ref = useRef(null)
  const [copied, setCopied] = useState(false)
  const scrollTo = useScrollTo()
  const reduced = useReducedMotionPref()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const bigX = useTransform(scrollYProgress, [0, 1], [reduced ? '0%' : '-30%', '0%'])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon />, external: true },
    profile.github && { href: profile.github, label: 'GitHub', icon: <GithubIcon />, external: true },
    { href: profile.resume, label: 'Resume (PDF)', icon: <Download size={20} />, download: 'Monika_Uke_Resume.pdf' },
  ].filter(Boolean)

  return (
    <section ref={ref} id="contact" aria-labelledby="contact-title" className="relative overflow-hidden pt-28 md:pt-40">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[60vw] w-[60vw] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" aria-hidden="true" />
      <div className="container-x relative">
        <div className="mb-6 flex items-center gap-4">
          <span className="label text-accent">06</span>
          <span className="h-px w-12 bg-line" />
          <span className="label">Contact</span>
        </div>
        <h2 id="contact-title" className="display text-[clamp(3rem,11vw,11rem)]">
          <RevealText text="Let’s build" className="block" />
          <RevealText text="something great." className="serif-i block text-accent" delay={0.15} />
        </h2>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="max-w-lg text-lg text-paper/75">
              Hiring for a senior frontend or React role, or want to talk about a product? My inbox is open.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-3 rounded-full bg-accent py-2 pl-2 pr-7 text-[clamp(1rem,2.2vw,1.5rem)] font-semibold text-ink">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-accent"><Mail size={20} /></span>
                  {profile.email}
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={copy}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                className="grid h-16 w-16 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
              </button>
              <span role="status" aria-live="polite" className="label text-accent">{copied ? 'Copied!' : ''}</span>
            </div>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  {...(l.download ? { download: l.download } : {})}
                  className="group flex items-center justify-between py-5 text-xl transition-colors hover:text-accent"
                >
                  <span className="flex items-center gap-4">{l.icon} {l.label}</span>
                  <ArrowUpRight className="transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <motion.p aria-hidden="true" style={{ x: bigX }} className="display mt-24 whitespace-nowrap text-[22vw] leading-[0.8] text-outline select-none">
        Monika Uke
      </motion.p>

      <footer className="container-x flex flex-col gap-4 border-t border-line py-8 text-sm text-mute md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} {profile.name}. Designed & built with React.</span>
        <span className="label">{profile.location} · <Clock tz={profile.timezone} /></span>
        <button type="button" onClick={() => scrollTo(0)} className="label w-fit hover:text-accent">Back to top ↑</button>
      </footer>
    </section>
  )
}
