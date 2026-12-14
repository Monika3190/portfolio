import { useReducer } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Lock, LockOpen, Pencil, Eye, Loader2 } from 'lucide-react'

/**
 * Interactive simulation of the document-locking workflow.
 * A reducer stands in for the Redux slice; a timeout stands in for the API.
 */
const USERS = { A: { id: 'u-101', name: 'Asha' }, B: { id: 'u-202', name: 'Bilal' } }
const DOC = { id: 'doc-42', name: 'Site-Policy-v4.docx' }

const initial = {
  lock: null, // { documentId, userId, userName }
  sessions: { A: 'closed', B: 'closed' }, // closed | opening | editing | readonly
  log: [],
}

function reducer(state, action) {
  const stamp = new Date().toLocaleTimeString('en-GB')
  const log = (line, tone = 'mute') => [{ line, tone, stamp, k: Math.random() }, ...state.log].slice(0, 7)
  switch (action.type) {
    case 'document/open/pending':
      return { ...state, sessions: { ...state.sessions, [action.who]: 'opening' }, log: log(`→ PUT /documents/${DOC.id}/lock  { userId: "${USERS[action.who].id}" }`) }
    case 'document/open/resolve':
      // The server decides: grant the lock only if it is free (or already ours)
      if (state.lock && state.lock.userId !== USERS[action.who].id) return reducer(state, { type: 'document/open/locked', who: action.who })
      return reducer(state, { type: 'document/open/fulfilled', who: action.who })
    case 'document/open/fulfilled':
      return {
        ...state,
        lock: { documentId: DOC.id, userId: USERS[action.who].id, userName: USERS[action.who].name },
        sessions: { ...state.sessions, [action.who]: 'editing' },
        log: log(`← 200 lock granted to ${USERS[action.who].name}`, 'ok'),
      }
    case 'document/open/locked':
      return { ...state, sessions: { ...state.sessions, [action.who]: 'readonly' }, log: log(`← 423 locked by ${state.lock.userName} · opened read-only`, 'warn') }
    case 'document/close': {
      const holder = state.lock && state.lock.userId === USERS[action.who].id
      return {
        ...state,
        lock: holder ? null : state.lock,
        sessions: { ...state.sessions, [action.who]: 'closed' },
        log: holder ? log(`→ DELETE /documents/${DOC.id}/lock · released`, 'ok') : log(`${USERS[action.who].name} closed the read-only view`),
      }
    }
    case 'reset':
      return initial
    default:
      return state
  }
}

function Pane({ who, state, onOpen, onClose }) {
  const s = state.sessions[who]
  const user = USERS[who]
  const editable = s === 'editing'
  return (
    <div className="flex min-h-[300px] flex-col rounded-2xl border border-line bg-ink-2 p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`grid h-9 w-9 place-items-center rounded-full font-bold text-ink ${who === 'A' ? 'bg-violet' : 'bg-ember'}`}>{who}</span>
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="label !text-[10px]">{user.id}</p>
          </div>
        </div>
        {s === 'closed' ? (
          <button type="button" onClick={onOpen} className="rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink hover:bg-accent">
            Open document
          </button>
        ) : (
          <button type="button" onClick={onClose} disabled={s === 'opening'} className="rounded-full border border-line px-4 py-2 text-sm hover:border-paper disabled:opacity-40">
            Close
          </button>
        )}
      </div>
      <div className="relative flex-1 overflow-hidden rounded-xl border border-white/5 bg-ink p-4">
        <AnimatePresence mode="wait">
          {s === 'closed' && (
            <motion.p key="c" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid h-full place-items-center text-center text-sm text-mute">
              {DOC.name} is closed
            </motion.p>
          )}
          {s === 'opening' && (
            <motion.p key="o" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full items-center justify-center gap-2 text-sm text-mute">
              <Loader2 size={16} className="animate-spin" /> Requesting lock…
            </motion.p>
          )}
          {(s === 'editing' || s === 'readonly') && (
            <motion.div key="e" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex h-full flex-col gap-3">
              <div className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${editable ? 'bg-accent/10 text-accent' : 'bg-ember/10 text-ember'}`}>
                {editable ? <Pencil size={13} /> : <Lock size={13} />}
                {editable ? 'You hold the lock — editing enabled' : `Locked by ${state.lock?.userName ?? 'another user'} — view only`}
              </div>
              <label className="sr-only" htmlFor={`doc-${who}`}>Document text for {user.name}</label>
              <textarea
                id={`doc-${who}`}
                readOnly={!editable}
                defaultValue={'All personnel must wear PPE on site.\nEquipment certificates are reviewed monthly.'}
                className={`min-h-[110px] flex-1 resize-none rounded-lg bg-transparent p-2 font-mono text-xs leading-relaxed outline-none ${editable ? 'ring-1 ring-accent/30' : 'cursor-not-allowed text-paper/50'}`}
              />
              {!editable && <p className="flex items-center gap-1.5 text-[11px] text-mute"><Eye size={12} /> Edits are disabled while another user holds the lock</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function LockDemo() {
  const [state, dispatch] = useReducer(reducer, initial)
  const open = (who) => {
    dispatch({ type: 'document/open/pending', who })
    setTimeout(() => dispatch({ type: 'document/open/resolve', who }), 700)
  }

  return (
    <div className="rounded-[2rem] border border-line bg-ink p-4 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="label text-accent">Interactive simulation</p>
          <p className="mt-1 text-paper/70">Open the document as Asha, then try as Bilal.</p>
        </div>
        <button type="button" onClick={() => dispatch({ type: 'reset' })} className="label rounded-full border border-line px-4 py-2 hover:text-paper">
          Reset
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Pane who="A" state={state} onOpen={() => open('A')} onClose={() => dispatch({ type: 'document/close', who: 'A' })} />
        <Pane who="B" state={state} onOpen={() => open('B')} onClose={() => dispatch({ type: 'document/close', who: 'B' })} />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.3fr]">
        <div className="rounded-2xl border border-line bg-ink-2 p-5 font-mono text-xs">
          <p className="label mb-3 flex items-center gap-2">
            {state.lock ? <Lock size={12} className="text-accent" /> : <LockOpen size={12} />} store.documentLock
          </p>
          <pre className="whitespace-pre-wrap text-paper/80">{JSON.stringify(state.lock ?? { status: 'unlocked' }, null, 2)}</pre>
        </div>
        <div className="rounded-2xl border border-line bg-ink-2 p-5 font-mono text-xs" aria-live="polite">
          <p className="label mb-3">API log</p>
          {state.log.length === 0 && <p className="text-mute">No requests yet.</p>}
          <ul className="space-y-1.5">
            <AnimatePresence initial={false}>
              {state.log.map((l) => (
                <motion.li key={l.k} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className={l.tone === 'ok' ? 'text-accent' : l.tone === 'warn' ? 'text-ember' : 'text-paper/60'}>
                  <span className="text-mute">{l.stamp}</span> {l.line}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
      <p className="mt-4 text-xs text-mute">
        Simplified illustration of the pattern — endpoint names, status codes and release-on-close are for the demo only.
      </p>
    </div>
  )
}
