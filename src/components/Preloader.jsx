import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ease } from './Reveal'

const words = ['React', 'Redux', 'TypeScript', 'Micro-frontends', 'Monika Uke']

/** First-visit intro: counter 0→100 while key words flash, then the panels lift away. */
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let raf
    const start = performance.now()
    const duration = 1500
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      // ease-out so the count slows near 100
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  const word = words[Math.min(words.length - 1, Math.floor((count / 100) * words.length))]

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex"
      role="status"
      aria-label="Loading portfolio"
      exit={{ pointerEvents: 'none' }}
    >
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="h-full flex-1 bg-ink"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.9, ease, delay: i * 0.07 } }}
        />
      ))}
      <motion.div
        className="absolute inset-0 flex flex-col justify-between p-[clamp(1.25rem,4vw,3.5rem)]"
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
      >
        <div className="flex items-center justify-between">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-paper font-extrabold tracking-tighter text-ink">MU</span>
          <span className="label">Portfolio — {new Date().getFullYear()}</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <div className="overflow-hidden">
            <motion.p
              key={word}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease }}
              className={`display text-[clamp(2rem,6vw,5rem)] ${word === 'Monika Uke' ? 'text-accent' : 'text-paper'}`}
            >
              {word}
            </motion.p>
          </div>
          <p className="display tabular-nums text-[clamp(4rem,16vw,14rem)] leading-none text-accent">
            {count}
            <span className="text-[0.3em] text-mute">%</span>
          </p>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent" style={{ transform: `scaleX(${count / 100})` }} />
      </motion.div>
    </motion.div>
  )
}
