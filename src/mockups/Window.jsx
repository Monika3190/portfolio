/** Shared browser-window frame for illustrative mockups. */
export default function Window({ title, children, className = '', accent = '#5b8def' }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-[#111b2f] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/5 bg-[#152039] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
        <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[10px] text-white/40">{title}</span>
      </div>
      {children}
    </div>
  )
}
