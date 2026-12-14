import Window from './Window'
import { Package, Search, ShoppingCart, SlidersHorizontal } from 'lucide-react'

/** Illustrative UI — not real product data. */
export default function InventoryMockup({ compact = false }) {
  const rows = [
    ['Steel brackets', 'In stock', 'ok'],
    ['Cable trays', 'Low', 'low'],
    ['Anchor bolts', 'In stock', 'ok'],
    ['Junction boxes', 'Reorder', 'out'],
  ]
  return (
    <div className="relative aspect-[4/3] w-full select-none" aria-hidden="true">
      <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_70%_30%,rgba(240,160,75,0.2),transparent_60%)]" />
      <Window title="inventory / catalogue" className="absolute right-[4%] top-[6%] w-[80%]" accent="#f0a04b">
        <div className="space-y-3 p-4 text-[10px] text-white/70">
          <div className="flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-white/40"><Search size={12} /> Search items</div>
            <div className="flex items-center gap-1 rounded-lg bg-white/5 px-3 py-2"><SlidersHorizontal size={12} /> Filters</div>
          </div>
          <div className="flex gap-1.5">
            {['All', 'Hardware', 'Electrical', 'Safety'].map((c, i) => (
              <span key={c} className={`rounded-full px-2.5 py-1 ${i === 0 ? 'bg-ember text-ink' : 'bg-white/5'}`}>{c}</span>
            ))}
          </div>
          <div className="overflow-hidden rounded-xl border border-white/5">
            <div className="grid grid-cols-[1fr_70px_60px] bg-white/[0.04] px-3 py-2 text-white/40"><span>Item</span><span>Status</span><span className="text-right">Qty</span></div>
            {rows.map(([n, s, k], i) => (
              <div key={n} className="grid grid-cols-[1fr_70px_60px] items-center border-t border-white/5 px-3 py-2.5">
                <span className="flex items-center gap-2 text-white/80"><Package size={12} className="text-white/40" /> {n}</span>
                <span className={k === 'ok' ? 'text-accent' : k === 'low' ? 'text-ember' : 'text-violet'}>{s}</span>
                <span className="flex justify-end gap-1">
                  <span className="grid h-5 w-5 place-items-center rounded bg-white/5">−</span>
                  <span className="grid h-5 w-5 place-items-center rounded bg-white/10 text-white">{i + 1}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Window>
      <div data-depth="1.6" className="absolute bottom-[8%] left-[2%] w-[44%] rounded-2xl border border-white/10 bg-[#17233b]/95 p-4 text-[10px] shadow-2xl backdrop-blur">
        <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold text-white"><ShoppingCart size={14} className="text-ember" /> Order draft</div>
        {['Steel brackets × 1', 'Cable trays × 2', 'Anchor bolts × 3'].map((t) => (
          <div key={t} className="border-t border-white/5 py-1.5 text-white/70">{t}</div>
        ))}
        <div className="mt-2 rounded-lg bg-ember py-2 text-center font-semibold text-ink">Submit order</div>
      </div>
      {!compact && (
        <div data-depth="2.4" className="absolute left-[8%] top-[10%] flex gap-1 rounded-full border border-white/10 bg-ink p-1.5 text-[10px] shadow-2xl">
          {['Draft', 'Submitted', 'Approved'].map((s, i) => (
            <span key={s} className={`rounded-full px-3 py-1 ${i === 1 ? 'bg-ember text-ink' : 'text-white/60'}`}>{s}</span>
          ))}
        </div>
      )}
    </div>
  )
}
