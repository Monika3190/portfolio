import { lazy, Suspense, useCallback, useLayoutEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SmoothScrollProvider, useLenis } from './hooks/SmoothScroll'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import Preloader from './components/Preloader'

const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Reset scroll to top when a new page mounts (after the exit transition). */
function ScrollReset({ children }) {
  const lenis = useLenis()
  const { pathname, state, hash } = useLocation()
  useLayoutEffect(() => {
    if (state?.scrollTo || hash) return
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    requestAnimationFrame(() => ScrollTrigger.refresh())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])
  return children
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <ScrollReset>
          <Suspense fallback={<div className="min-h-[100svh]" />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/work/:slug" element={<main id="main"><CaseStudy /></main>} />
              <Route path="*" element={<main id="main"><NotFound /></main>} />
            </Routes>
          </Suspense>
        </ScrollReset>
      </PageTransition>
    </AnimatePresence>
  )
}

const shouldIntro = () => {
  try {
    return !sessionStorage.getItem('mu-intro') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export default function App() {
  const [loading, setLoading] = useState(shouldIntro)
  const done = useCallback(() => {
    try { sessionStorage.setItem('mu-intro', '1') } catch { /* private mode */ }
    setLoading(false)
  }, [])
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <a href="#main" className="sr-only z-[90] rounded-full bg-accent px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <AnimatePresence>{loading && <Preloader key="intro" onDone={done} />}</AnimatePresence>
        {!loading && (
          <>
            <ScrollProgress />
            <Nav />
            <AnimatedRoutes />
          </>
        )}
        <Cursor />
        <div className="grain" aria-hidden="true" />
      </SmoothScrollProvider>
    </MotionConfig>
  )
}
