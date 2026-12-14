import { memo, useEffect, useState } from 'react'

const fmt = (tz) =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz, hour12: false }).format(new Date())

/** Isolated so the per-minute tick never re-renders anything else. */
function Clock({ tz = 'Asia/Kolkata', suffix = 'IST' }) {
  const [time, setTime] = useState(() => fmt(tz))
  useEffect(() => {
    const id = setInterval(() => setTime(fmt(tz)), 15000)
    return () => clearInterval(id)
  }, [tz])
  return (
    <span>
      {time} {suffix}
    </span>
  )
}
export default memo(Clock)
