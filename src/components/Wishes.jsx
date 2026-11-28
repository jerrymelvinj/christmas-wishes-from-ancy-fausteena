import { motion } from 'framer-motion'
import { BowPattern, Holly, Ornament, Star, C } from './Art'

function PinIcon({ kind }) {
  if (kind === 'holly') return <Holly size={62} />
  if (kind === 'star') return <Star size={34} />
  return <Ornament type={kind} size={34} />
}

function WishCard({ wish, index }) {
  const right = index % 2 === 0 // which side the tag's notch & twine hole sit on
  const tilt = [-3, 2.5, -2][index % 3]
  const clip = right
    ? 'polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% calc(100% - 26px), calc(100% - 26px) 100%, 0 100%)'
    : 'polygon(26px 0, 100% 0, 100% 100%, 26px 100%, 0 calc(100% - 26px), 0 26px)'

  return (
    <motion.div
      className={`relative ${right ? 'mr-3' : 'ml-3'}`}
      initial={{ opacity: 0, y: 50, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* twine through the tag hole */}
      <svg
        className={`absolute top-1/2 h-16 w-20 -translate-y-1/2 ${right ? '-right-12' : '-left-12 -scale-x-100'}`}
        viewBox="0 0 80 64"
        aria-hidden
      >
        <path d="M14 30C34 20 50 44 80 26M14 34C36 40 52 18 80 40" fill="none" stroke="#C8A97A" strokeWidth="2.2" strokeLinecap="round" />
      </svg>

      <div style={{ filter: 'drop-shadow(0 12px 14px rgba(0,0,0,.35))' }}>
        <div className="paper relative px-7 pb-7 pt-9" style={{ clipPath: clip }}>
          <span
            className={`absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-pine shadow-[inset_0_1px_2px_rgba(0,0,0,.5)] ring-2 ring-[#E8D9BF] ${right ? 'right-4' : 'left-4'}`}
          />
          <div className={right ? 'pr-5' : 'pl-5'}>
            <h3 className="font-hand text-[27px] leading-tight text-crimson">{wish.title}</h3>
            <p className="mt-2 font-body text-[14.5px] leading-relaxed text-ink">{wish.message}</p>
            <p className="mt-3 text-right font-hand text-[21px] text-pine">— {wish.signature}</p>
          </div>
        </div>
      </div>

      {/* pinned decoration + tape */}
      <div className={`absolute -top-6 ${right ? 'left-5' : 'right-5'}`}>
        <div className={`washi absolute left-1/2 top-3 h-5 w-16 -translate-x-1/2 ${right ? 'rotate-[-8deg]' : 'rotate-[8deg]'}`} />
        <div className="relative drop-shadow-[0_3px_3px_rgba(0,0,0,.25)]">
          <PinIcon kind={wish.icon} />
        </div>
      </div>
    </motion.div>
  )
}

export default function Wishes({ wishes }) {
  return (
    <section className="relative overflow-hidden bg-pine pb-20 pt-10">
      <BowPattern />
      <div className="relative px-6 text-center">
        <motion.p
          className="font-hand text-[24px] text-gold-light"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          from our home to yours
        </motion.p>
        <motion.h2
          className="mt-1 font-display text-[40px] font-bold uppercase leading-[0.95] tracking-[0.04em] text-cream"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Our Wishes
          <br />
          For You
        </motion.h2>
      </div>

      <div className="relative mt-14 space-y-14 px-7">
        {wishes.map((w, i) => (
          <WishCard key={i} wish={w} index={i} />
        ))}
      </div>

      <p className="relative mt-14 text-center font-hand text-[22px] text-cream/80">
        <span style={{ color: C.goldLight }}>✦</span> with all our hearts <span style={{ color: C.goldLight }}>✦</span>
      </p>
    </section>
  )
}
