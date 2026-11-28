import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { GiftBox, Sparkle, Star, rng, C } from './Art'

export default function Surprise({ blessing }) {
  const [revealed, setRevealed] = useState(false)
  const [bursts, setBursts] = useState(0)

  const sparks = useMemo(() => {
    const r = rng(21)
    return Array.from({ length: 22 }, () => {
      const a = r() * Math.PI * 2
      const d = 120 + r() * 90
      return { x: Math.cos(a) * d, y: Math.sin(a) * d, s: 8 + r() * 12, delay: r() * 0.25, star: r() > 0.5 }
    })
  }, [])

  const toggle = () => {
    if (!revealed) setBursts((b) => b + 1)
    setRevealed((v) => !v)
  }

  return (
    <section className="felt relative overflow-hidden bg-crimson pb-20 pt-12">
      {/* scattered twinkles */}
      {[
        ['10%', '12%'], ['86%', '18%'], ['6%', '62%'], ['90%', '70%'], ['20%', '88%'], ['76%', '90%'],
      ].map(([l, t], i) => (
        <span key={i} className="twinkle pointer-events-none absolute" style={{ left: l, top: t, animationDelay: `${i * 0.35}s` }} aria-hidden>
          <Sparkle size={i % 2 ? 10 : 14} color={C.goldLight} />
        </span>
      ))}

      <div className="relative px-6 text-center">
        <p className="font-hand text-[24px] text-gold-light">one more thing…</p>
        <h2 className="mt-1 font-display text-[40px] font-bold uppercase leading-[0.95] tracking-[0.04em] text-cream">
          A Little
          <br />
          Surprise
        </h2>
      </div>

      <div className="relative mx-auto mt-10 h-[380px] w-[300px]" style={{ perspective: 1200 }}>
        {/* sparkle burst behind the card */}
        <div className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden>
          {bursts > 0 &&
            sparks.map((s, i) => (
              <motion.span
                key={`${bursts}-${i}`}
                className="absolute -ml-2 -mt-2 block"
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.3 }}
                animate={{ x: [0, s.x], y: [0, s.y], opacity: [0, 1, 0], scale: [0.3, 1.2, 0.6], rotate: [0, 120] }}
                transition={{ duration: 1.4, delay: 0.35 + s.delay, ease: 'easeOut' }}
              >
                {s.star ? <Star size={s.s} color={C.goldLight} /> : <Sparkle size={s.s} color={C.gold} />}
              </motion.span>
            ))}
        </div>

        <motion.button
          type="button"
          onClick={toggle}
          className="preserve-3d relative h-full w-full cursor-pointer"
          animate={{ rotateY: revealed ? 180 : 0 }}
          transition={{ duration: 0.9, ease: [0.4, 0.1, 0.2, 1] }}
          aria-label={revealed ? 'Close the blessing' : 'Tap for a special blessing'}
          aria-pressed={revealed}
        >
          {/* front: gift */}
          <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-gold/50 bg-crimson-dark/40">
            <div className="absolute inset-2 rounded-xl border border-dashed border-gold/30" />
            <GiftBox size={190} />
            <p className="mt-2 font-hand text-[28px] leading-none text-cream">Tap for a</p>
            <p className="font-display text-[24px] font-bold uppercase tracking-[0.08em] text-gold-light">Special Blessing</p>
          </div>

          {/* back: blessing */}
          <div
            className="backface-hidden paper absolute inset-0 flex flex-col items-center justify-center rounded-2xl px-7 text-center shadow-[0_20px_40px_-10px_rgba(0,0,0,.5)]"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border-2 border-gold" />
            <div className="pointer-events-none absolute inset-[15px] rounded-lg border border-gold/50" />
            <Star size={26} />
            <p className="mt-2 font-hand text-[22px] text-crimson-light">{blessing.heading}</p>
            <p className="mt-3 font-display text-[21px] font-medium italic leading-snug text-ink">{blessing.message}</p>
            <p className="mt-4 font-display text-[15px] font-bold uppercase tracking-[0.14em] text-crimson">{blessing.footer}</p>
            <p className="mt-1 font-hand text-[20px] text-pine">— {blessing.signature}</p>
          </div>
        </motion.button>
      </div>

      <p className="relative mt-6 text-center font-body text-[11px] uppercase tracking-[0.26em] text-cream/60">
        {revealed ? 'tap the card to wrap it back up' : 'go on, unwrap it'}
      </p>
    </section>
  )
}
