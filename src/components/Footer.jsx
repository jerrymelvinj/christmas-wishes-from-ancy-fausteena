import { motion } from 'framer-motion'
import { Bow, BowPattern, Sparkle, C } from './Art'

export default function Footer({ onReplay }) {
  return (
    <footer className="relative overflow-hidden bg-pine px-8 pb-[calc(3rem+env(safe-area-inset-bottom))] pt-10 text-center">
      <BowPattern />
      <motion.div
        className="relative flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <Bow size={96} />
        <p className="mt-5 font-display text-[25px] font-medium italic leading-snug text-cream">
          Wishing your family peace, joy, and laughter this Christmas
        </p>
        <div className="my-4 flex items-center gap-3" aria-hidden>
          <span className="h-px w-10 bg-gold/70" />
          <Sparkle size={12} color={C.goldLight} />
          <span className="h-px w-10 bg-gold/70" />
        </div>
        <p className="font-hand text-[24px] text-gold-light">Love,</p>
        <p className="font-hand text-[38px] leading-none text-cream">Ancy &amp; Fausteena</p>

        <button
          type="button"
          onClick={onReplay}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold bg-crimson px-7 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.24em] text-cream shadow-[0_10px_24px_-8px_rgba(0,0,0,.6)] transition-transform duration-200 active:scale-95"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
            <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Replay Surprise
        </button>

        <p className="mt-10 font-body text-[10px] uppercase tracking-[0.3em] text-cream/45">Christmas 2026 · made with love</p>
      </motion.div>
    </footer>
  )
}
