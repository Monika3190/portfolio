import Window from './Window'
import { Lock, Eye, Pencil } from 'lucide-react'

/** Illustrative UI — two users, one document. */
export default function LockMockup({ compact = false }) {
  const lines = [92, 78, 85, 60, 88, 70]
  return (
    <div className="relative aspect-[4/3] w-full select-none" aria-hidden="true">
      <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,rgba(167,139,250,0.2),transparent_60%)]" />
      <Window title="docs / policy-v4 — Editing" className="absolute left-[3%] top-[8%] w-[58%]" accent="#a78bfa">
        <div className="space-y-2 p-4 text-[10px]">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 rounded-full bg-accent/15 px-2 py-1 text-accent"><Pencil size={11} /> You have the lock</span>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-violet font-semibold text-ink">A</span>
          </div>
          {lines.map((w, i) => (
            <div key={i} className="h-2 rounded-full bg-white/15" style={{ width: `${w}%` }} />
          ))}
          <div className="h-2 w-1/3 rounded-full bg-violet/70" />
        </div>
      </Window>
      <Window title="docs / policy-v4 — Read only" className="absolute bottom-[6%] right-[3%] w-[58%]" accent="#f0a04b">
        <div className="space-y-2 p-4 text-[10px]">
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-ember/30 bg-ember/10 px-2.5 py-2 text-ember">
            <Lock size={12} /> Locked by User A — view only
          </div>
          {lines.slice(0, 4).map((w, i) => (
            <div key={i} className="h-2 rounded-full bg-white/10" style={{ width: `${w}%` }} />
          ))}
          <div className="flex items-center gap-1.5 pt-1 text-white/40"><Eye size={11} /> Editing disabled</div>
        </div>
      </Window>
      {!compact && (
        <div data-depth="2.2" className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-white/10 bg-ink shadow-2xl">
          <span className="absolute inset-0 rounded-2xl border border-violet/60 anim-pulse-ring" />
          <Lock size={24} className="text-violet" />
        </div>
      )}
    </div>
  )
}
