import { Link } from 'react-router-dom'
import { useEffect } from 'react'

export default function NotFound() {
  useEffect(() => {
    const prev = document.title
    document.title = 'Page not found — Monika Uke'
    return () => {
      document.title = prev
    }
  }, [])
  return (
    <div className="container-x grid min-h-[100svh] place-content-center text-center">
      <p className="label text-accent">Error 404</p>
      <h1 className="display mt-6 text-[clamp(5rem,20vw,16rem)]">
        Lo<span className="serif-i text-accent">st.</span>
      </h1>
      <p className="mx-auto mt-6 max-w-md text-paper/70">This page doesn’t exist — but the portfolio does.</p>
      <Link to="/" className="mx-auto mt-10 inline-flex rounded-full bg-accent px-7 py-4 font-semibold text-ink">
        Back home
      </Link>
    </div>
  )
}
