import Window from './Window'
import { HardHat, FileUp, Sparkles, ShieldCheck, Truck } from 'lucide-react'

/** Illustrative UI — not real product data. */
export default function SafetyMockup({ compact = false }) {
  return (
    <div className="relative aspect-[4/3] w-full select-none" aria-hidden="true">
      <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(91,141,239,0.18),transparent_60%)]" />
      <Window title="safety-solutions / vendors / upload" className="absolute left-[4%] top-[6%] w-[78%]" accent="#5b8def">
        <div className="grid grid-cols-[110px_1fr] text-[10px] text-white/70">
          <aside className="space-y-1.5 border-r border-white/5 p-3">
            {['Dashboard', 'Sites', 'Vendors', 'Equipment', 'Reports'].map((n, i) => (
              <div key={n} className={`rounded-md px-2 py-1.5 ${i === 2 ? 'bg-accent/15 text-accent' : ''}`}>{n}</div>
            ))}
          </aside>
          <div className="space-y-3 p-4">
            <div className="flex items-center justify-between">
              <div className="text-[13px] font-semibold text-white">Vendor certification</div>
              <div className="rounded-full bg-accent px-2.5 py-1 font-semibold text-ink">Upload</div>
            </div>
            <div className="grid place-items-center gap-1 rounded-xl border border-dashed border-accent/40 bg-accent/5 py-5 text-center">
              <FileUp size={18} className="text-accent" />
              <div className="text-white/80">Drop certification documents</div>
              <div className="text-white/35">PDF · images</div>
            </div>
            {[
              ['equipment-cert.pdf', 'Extracting…', 'proc'],
              ['vendor-licence.pdf', 'Ready for review', 'ok'],
              ['inspection.pdf', 'Uploading', 'up'],
            ].map(([f, s, k]) => (
              <div key={f} className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-3 py-2">
                <div className="h-6 w-5 rounded-sm bg-white/10" />
                <div className="flex-1">
                  <div className="text-white/80">{f}</div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
                    <div className={`h-full rounded-full ${k === 'ok' ? 'w-full bg-accent' : k === 'proc' ? 'w-2/3 bg-accent/70 anim-shimmer' : 'w-1/3 bg-white/40'}`} />
                  </div>
                </div>
                <span className={`rounded-full px-2 py-0.5 ${k === 'ok' ? 'bg-accent/15 text-accent' : 'bg-white/5 text-white/50'}`}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </Window>
      <div data-depth="1.6" className="absolute right-[2%] top-[38%] w-[42%] rounded-2xl border border-white/10 bg-[#17233b]/95 p-4 text-[10px] shadow-2xl backdrop-blur">
        <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold text-white"><Sparkles size={14} className="text-accent" /> AI-extracted inventory</div>
        {[['Excavator', 'Review'], ['Tower crane', 'Valid'], ['Loader', 'Valid']].map(([n, s]) => (
          <div key={n} className="flex items-center justify-between border-t border-white/5 py-2 text-white/70">
            <span className="flex items-center gap-2"><Truck size={12} /> {n}</span>
            <span className={s === 'Valid' ? 'text-accent' : 'text-ember'}>{s}</span>
          </div>
        ))}
      </div>
      {!compact && (
        <div data-depth="2.4" className="absolute bottom-[4%] left-[10%] flex items-center gap-3 rounded-full border border-white/10 bg-ink px-4 py-2.5 text-[11px] shadow-2xl">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-ink"><HardHat size={14} /></span>
          <span className="text-white/80">Site compliance</span>
          <ShieldCheck size={14} className="text-accent" />
        </div>
      )}
    </div>
  )
}
