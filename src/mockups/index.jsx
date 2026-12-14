import { useLayoutEffect, useRef, useState } from 'react'
import SafetyMockup from './SafetyMockup'
import InventoryMockup from './InventoryMockup'
import LockMockup from './LockMockup'

const map = { safety: SafetyMockup, inventory: InventoryMockup, lock: LockMockup }
const BASE = 720 // mockups are designed at this width, then scaled to fit

export default function Mockup({ type, ...rest }) {
  const C = map[type]
  const ref = useRef(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / BASE))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  if (!C) return null
  return (
    <div ref={ref} className="relative w-full" style={{ aspectRatio: '4 / 3' }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: BASE, transform: `scale(${scale})` }}>
        <C {...rest} />
      </div>
    </div>
  )
}
