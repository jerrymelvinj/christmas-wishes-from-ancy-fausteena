import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { HangingOrnament, PineSprig, Santa, Sparkle, Star, C } from './Art'

// x is a fraction of the width; the thread starts on the curved string at that point.
const ORNAMENTS = [
  { x: 0.09, len: 30, type: 'swirl', size: 46, delay: 0 },
  { x: 0.28, len: 64, type: 'finial', size: 40, delay: 1.1 },
  { x: 0.5, len: 28, type: 'banded', size: 54, delay: 0.5 },
  { x: 0.71, len: 58, type: 'dots', size: 44, delay: 1.7 },
  { x: 0.9, len: 34, type: 'swirl', size: 40, delay: 0.8 },
]
const stringY = (t) => 6 + 44 * t * (1 - t) // matches the quadratic curve below

const STARS = [
  { l: '8%', t: '30%', s: 16 }, { l: '86%', t: '27%', s: 20 }, { l: '14%', t: '58%', s: 12 },
  { l: '80%', t: '55%', s: 14 }, { l: '50%', t: '24%', s: 10 }, { l: '92%', t: '72%', s: 10 },
]

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero({ revealed }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yStars = useTransform(scrollYProgress, [0, 1], [0, -160])
  const ySprigs = useTransform(scrollYProgress, [0, 1], [0, -80])
  const ySanta = useTransform(scrollYProgress, [0, 1], [0, 110])
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, 50])

  return (
    <section ref={ref} className="paper relative overflow-hidden pb-12">
      {/* hanging ornaments */}
      <svg viewBox="0 0 430 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[40px] w-full" aria-hidden>
        <path d="M-4 6Q215 50 434 6" fill="none" stroke={C.goldDark} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </svg>
      {ORNAMENTS.map((o, i) => (
        <div key={i} className="absolute -translate-x-1/2" style={{ left: `${o.x * 100}%`, top: stringY(o.x) - 1 }}>
          <HangingOrnament {...o} length={o.len} duration={3 + (i % 3) * 0.6} />
        </div>
      ))}

      {/* parallax layers */}
      <motion.div style={{ y: yStars }} className="pointer-events-none absolute inset-0" aria-hidden>
        {STARS.map((s, i) => (
          <span key={i} className="twinkle absolute" style={{ left: s.l, top: s.t, animationDelay: `${i * 0.4}s` }}>
            {i % 2 ? <Sparkle size={s.s} /> : <Star size={s.s} />}
          </span>
        ))}
      </motion.div>
      <motion.div style={{ y: ySprigs }} className="pointer-events-none absolute inset-0" aria-hidden>
        <PineSprig size={110} className="absolute -left-6 top-[44%] rotate-[18deg]" />
        <PineSprig size={100} flip className="absolute -right-5 top-[40%]" />
      </motion.div>

      <motion.div
        style={{ y: yTitle }}
        className="relative z-10 flex flex-col items-center px-6 pt-[168px] text-center"
        initial="hidden"
        animate={revealed ? 'show' : 'hidden'}
        transition={{ staggerChildren: 0.14, delayChildren: 0.15 }}
      >
        <motion.p variants={item} className="font-hand text-[24px] leading-none text-crimson-light">
          a little letter, just for you
        </motion.p>
        <motion.h1
          variants={item}
          className="mt-3 font-display font-bold uppercase leading-[0.84] tracking-[0.02em] text-crimson"
          style={{ fontSize: 'clamp(50px, 15.5vw, 68px)' }}
        >
          Merry
          <br />
          Christmas
        </motion.h1>
        <motion.div variants={item} className="mt-4 flex items-center gap-3" aria-hidden>
          <span className="h-px w-12 bg-gold" />
          <Star size={14} />
          <span className="h-px w-12 bg-gold" />
        </motion.div>
        <motion.p variants={item} className="mt-3 font-hand text-[30px] leading-[1.05] text-pine">
          Warmest wishes from
          <br />
          Ancy &amp; Fausteena
        </motion.p>
      </motion.div>

      <motion.div style={{ y: ySanta }} className="relative z-10 mt-6 flex justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <span className="absolute -left-14 top-2 -rotate-12 font-hand text-[22px] text-crimson">Ho ho ho!</span>
          <Santa size={150} />
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10 mt-6 flex flex-col items-center text-pine/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <span className="font-body text-[10px] uppercase tracking-[0.3em]">scroll for more love</span>
        <svg width="18" height="18" viewBox="0 0 24 24" className="bob mt-1" aria-hidden>
          <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>
    </section>
  )
}
