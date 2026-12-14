import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Expertise from '../sections/Expertise'
import Work from '../sections/Work'
import Process from '../sections/Process'
import Experience from '../sections/Experience'
import Contact from '../sections/Contact'
import Marquee from '../components/Marquee'
import { useScrollTo } from '../hooks/SmoothScroll'

export default function Home() {
  const { state, hash } = useLocation()
  const navigate = useNavigate()
  const scrollTo = useScrollTo()

  // Arriving from another page with a target section (or a #hash link)
  useEffect(() => {
    const target = state?.scrollTo || hash?.slice(1)
    if (!target) return
    const t = setTimeout(() => {
      scrollTo(`#${target}`, { immediate: true })
      if (state?.scrollTo) navigate('/', { replace: true, state: null })
    }, 450)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, hash])

  return (
    <main id="main">
      <Hero />
      <div className="border-y border-line py-6">
        <Marquee
          items={['Reusable components', 'Predictable state', 'Real workflows', 'Accessible UI', 'Performance first']}
          className="display text-[clamp(1.8rem,4vw,3.4rem)] text-paper/90"
          baseVelocity={2}
        />
      </div>
      <About />
      <Expertise />
      <Work />
      <Process />
      <Experience />
      <Contact />
    </main>
  )
}
