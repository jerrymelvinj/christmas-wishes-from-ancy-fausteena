import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Holly, Snowflake, Sparkle, rng, C } from './Art'

const CONFETTI = [C.gold, C.goldLight, C.cream, C.crimsonLight, C.pineLeaf]

export function SnowField({ count = 26, seed = 3, color }) {
  const flakes = useMemo(() => {
    const r = rng(seed)
    return Array.from({ length: count }, () => ({
      left: r() * 100,
      size: 7 + r() * 12,
      dur: 8 + r() * 9,
      delay: -r() * 17,
      drift: (r() - 0.5) * 70,
      opacity: 0.35 + r() * 0.5,
      flake: r() > 0.5,
    }))
  }, [count, seed])
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snow absolute top-0"
          style={{ left: `${f.left}%`, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, '--drift': `${f.drift}px`, opacity: f.opacity }}
        >
          {f.flake ? (
            <Snowflake size={f.size} color={color} />
          ) : (
            <span className="block rounded-full" style={{ width: f.size / 2.3, height: f.size / 2.3, background: color || C.cream }} />
          )}
        </span>
      ))}
    </div>
  )
}

export default function EntryGate({ onOpen, onDone }) {
  const [opening, setOpening] = useState(false)
  const [flapBehind, setFlapBehind] = useState(false)

  const confetti = useMemo(() => {
    const r = rng(11)
    return Array.from({ length: 44 }, (_, i) => {
      const a = r() * Math.PI * 2
      const d = 90 + r() * 140
      const x = Math.cos(a) * d
      const y = Math.sin(a) * d * 0.75 - 70
      return { x, y, rot: (r() - 0.5) * 600, color: CONFETTI[i % CONFETTI.length], w: 5 + r() * 6, round: r() > 0.6, sparkle: i % 7 === 0, delay: r() * 0.18 }
    })
  }, [])

  const open = () => {
    if (opening) return
    setOpening(true)
    onOpen?.()
    setTimeout(() => setFlapBehind(true), 480)
    setTimeout(() => onDone?.(), 2900)
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex cursor-pointer select-none flex-col items-center justify-center overflow-hidden px-6 text-center"
      style={{ background: 'radial-gradient(ellipse at 50% 40%, #2A5039 0%, #1D3B2A 45%, #102318 100%)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      onClick={open}
      role="button"
      tabIndex={0}
      aria-label="Tap to open your Christmas greeting"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          open()
        }
      }}
    >
      <SnowField />

      <motion.div animate={{ opacity: opening ? 0 : 1, y: opening ? -12 : 0 }} transition={{ duration: 0.4 }} className="relative z-10">
        <p className="font-body text-[11px] uppercase tracking-[0.32em] text-gold-light/80">To our dearest family</p>
        <p className="mt-2 font-hand text-[28px] leading-tight text-cream">A little Christmas secret for you...</p>
      </motion.div>

      {/* Envelope */}
      <div className="relative z-10 mb-14 mt-28 h-[184px] w-[284px]" style={{ perspective: 900 }}>
        {/* back of envelope */}
        <div className="felt absolute inset-0 rounded-[6px] bg-crimson-dark shadow-[0_30px_50px_-12px_rgba(0,0,0,.6)]" style={{ zIndex: 0 }} />

        {/* letter */}
        <motion.div
          className="paper absolute inset-x-3 top-3 flex h-[164px] flex-col items-center justify-center rounded-[4px] shadow-[0_6px_16px_rgba(0,0,0,.25)]"
          style={{ zIndex: 2 }}
          initial={false}
          animate={opening ? { y: -138, scale: 1.04 } : { y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: opening ? 0.75 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          <Holly size={54} />
          <p className="font-display text-[23px] font-bold uppercase leading-none tracking-wide text-crimson">Merry Christmas</p>
          <p className="mt-1 font-hand text-[19px] text-pine">love, Ancy &amp; Fausteena</p>
        </motion.div>

        {/* front pocket */}
        <svg viewBox="0 0 284 184" className="absolute inset-0 h-full w-full" style={{ zIndex: 3 }} aria-hidden>
          <defs>
            <filter id="envNoise">
              <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" />
              <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .18 0" />
              <feComposite in2="SourceGraphic" operator="in" />
            </filter>
          </defs>
          <path d="M0 0L142 104 0 184Z" fill="#8E1A1C" />
          <path d="M284 0L142 104 284 184Z" fill="#861719" />
          <path d="M0 184L142 90 284 184Z" fill="#9A1F21" />
          <g filter="url(#envNoise)">
            <path d="M0 0L142 104 0 184ZM284 0L142 104 284 184ZM0 184L142 90 284 184Z" fill="#fff" />
          </g>
          <path d="M0 184L142 90 284 184" fill="none" stroke="#000" strokeOpacity=".12" />
        </svg>

        {/* flap */}
        <motion.div
          className="felt absolute inset-x-0 top-0 h-[112px]"
          style={{
            zIndex: flapBehind ? 1 : 4,
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            backgroundColor: C.crimsonLight,
            transformOrigin: '50% 0%',
          }}
          initial={false}
          animate={{ rotateX: opening ? 180 : 0 }}
          transition={{ duration: 0.75, delay: opening ? 0.15 : 0, ease: [0.6, 0.05, 0.3, 1] }}
        />

        {/* wax seal */}
        <div className="absolute left-1/2 top-[112px] -ml-[32px] -mt-[32px] h-16 w-16" style={{ zIndex: 5 }}>
          <motion.div
            className="absolute -inset-3 rounded-full bg-gold blur-xl"
            animate={opening ? { opacity: 0 } : { opacity: [0.25, 0.7, 0.25] }}
            transition={opening ? { duration: 0.2 } : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="relative flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              background: 'radial-gradient(circle at 35% 30%, #F6E39A 0%, #D4AF37 45%, #A8862A 100%)',
              boxShadow: '0 4px 10px rgba(0,0,0,.35), inset 0 -3px 6px rgba(0,0,0,.2)',
            }}
            animate={opening ? { scale: 0, opacity: 0, rotate: -40 } : { scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.35, ease: 'backIn' }}
          >
            <div className="absolute inset-[5px] rounded-full border border-dashed border-crimson-dark/40" />
            <span className="font-display text-[20px] font-bold italic text-crimson-dark">A&amp;F</span>
          </motion.div>
        </div>

        {/* confetti burst */}
        <div className="pointer-events-none absolute left-1/2 top-1/2" style={{ zIndex: 6 }}>
          {opening &&
            confetti.map((c, i) => (
              <motion.span
                key={i}
                className="absolute block"
                style={{
                  width: c.sparkle ? 14 : c.w,
                  height: c.sparkle ? 14 : c.round ? c.w : c.w * 1.8,
                  borderRadius: c.round ? 999 : 2,
                  background: c.sparkle ? 'transparent' : c.color,
                }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.4, rotate: 0 }}
                animate={{ x: [0, c.x, c.x * 1.08], y: [0, c.y, c.y + 90], opacity: [0, 1, 0], scale: [0.4, 1, 0.8], rotate: [0, c.rot / 2, c.rot] }}
                transition={{ duration: 1.7, delay: 0.85 + c.delay, ease: 'easeOut', times: [0, 0.4, 1] }}
              >
                {c.sparkle && <Sparkle size={14} color={C.goldLight} />}
              </motion.span>
            ))}
        </div>
      </div>

      <motion.div
        className="relative z-10 flex items-center gap-2 rounded-full border border-gold/60 bg-pine-dark/40 px-6 py-2.5"
        variants={{
          pulse: { opacity: [0.75, 1, 0.75], scale: [1, 1.06, 1], transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } },
          hide: { opacity: 0, scale: 0.9, transition: { duration: 0.3 } },
        }}
        animate={opening ? 'hide' : 'pulse'}
      >
        <Sparkle size={12} color={C.goldLight} />
        <span className="font-body text-[13px] font-semibold uppercase tracking-[0.28em] text-gold-light">Tap to Open</span>
        <Sparkle size={12} color={C.goldLight} />
      </motion.div>
    </motion.div>
  )
}
