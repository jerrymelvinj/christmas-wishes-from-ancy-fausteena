import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { BinderClip, Sparkle, C } from './Art'

// Shown if an image URL fails to load, so the layout never shows a broken image.
const FALLBACK =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><rect width='400' height='500' fill='%23F1E6D4'/><g fill='none' stroke='%23A3262A' stroke-width='6' opacity='.5'><rect x='140' y='190' width='120' height='90' rx='10'/><circle cx='200' cy='235' r='24'/></g><text x='200' y='330' text-anchor='middle' font-family='Georgia' font-size='22' fill='%237B1113' opacity='.6'>your photo here</text></svg>"

function PhotoImg({ photo, className = '' }) {
  return (
    <img
      src={photo.src}
      alt={photo.alt || photo.caption || 'Family photo'}
      loading="lazy"
      draggable={false}
      onError={(e) => {
        if (e.currentTarget.src !== FALLBACK) e.currentTarget.src = FALLBACK
      }}
      className={className}
    />
  )
}

function Polaroid({ photo, index, progress, onOpen }) {
  const dir = index % 2 ? 1 : -1
  const base = [-4, 3.5, 2.5, -3, -2, 4][index % 6]
  const swing = useTransform(progress, [0, 1], [base - 4 * dir, base + 4 * dir])
  const clipColor = index % 2 ? C.pineLight : C.crimson

  return (
    <motion.div
      className="relative w-full max-w-[172px]"
      style={{ rotate: swing, transformOrigin: '50% 0%' }}
      initial={{ opacity: 0, y: -36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute -top-[22px] left-1/2 z-10 -translate-x-1/2">
        <BinderClip color={clipColor} />
      </div>
      <button
        type="button"
        onClick={() => onOpen(index)}
        className="block w-full bg-white p-2 pb-1 text-left shadow-[0_10px_22px_-6px_rgba(58,42,34,.45)] transition-transform duration-200 active:scale-[0.97]"
        aria-label={`Open photo: ${photo.alt || photo.caption || 'family photo'}`}
      >
        <div className="aspect-[3/4] overflow-hidden bg-cream-dark">
          <PhotoImg photo={photo} className="h-full w-full object-cover" />
        </div>
        {photo.caption ? (
          <p className="px-1 pb-2 pt-1.5 text-center font-hand text-[19px] leading-tight text-ink">{photo.caption}</p>
        ) : (
          <div className="h-9" aria-hidden />
        )}
      </button>
    </motion.div>
  )
}

function PhotoRow({ photos, startIndex, onOpen }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const single = photos.length === 1
  return (
    <div ref={ref} className="relative pt-6">
      {/* the string */}
      <svg viewBox="0 0 430 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-10 w-full" aria-hidden>
        <path d="M-6 8Q215 44 436 8" fill="none" stroke="#8B6B4A" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={`relative flex ${single ? 'justify-center' : 'justify-around'} px-2`}>
        {photos.map((p, i) => (
          <div key={startIndex + i} className={`flex w-1/2 justify-center px-2.5 ${!single ? 'mt-[10px]' : 'mt-[14px]'}`}>
            <Polaroid photo={p} index={startIndex + i} progress={scrollYProgress} onOpen={onOpen} />
          </div>
        ))}
      </div>
    </div>
  )
}

function Lightbox({ photos, index, onClose, onNav }) {
  const photo = photos[index]
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose, onNav])

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0c140f]/90 px-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt || photo.caption || 'Family photo'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.figure
          key={index}
          className="w-full max-w-[400px] bg-white p-3 pb-2 shadow-2xl"
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.6}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) onNav(1)
            else if (info.offset.x > 60) onNav(-1)
          }}
        >
          <PhotoImg photo={photo} className="max-h-[70svh] w-full object-cover" />
          {photo.caption ? (
            <figcaption className="py-2 text-center font-hand text-[26px] text-ink">{photo.caption}</figcaption>
          ) : (
            <div className="h-8" aria-hidden />
          )}
        </motion.figure>
      </AnimatePresence>

      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 text-cream backdrop-blur"
        aria-label="Close photo"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
      {photos.length > 1 && (
        <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-6 text-cream" onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => onNav(-1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/15" aria-label="Previous photo">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          </button>
          <span className="font-body text-[12px] tracking-[0.2em] text-cream/70">
            {index + 1} / {photos.length}
          </span>
          <button type="button" onClick={() => onNav(1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/15" aria-label="Next photo">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          </button>
        </div>
      )}
    </motion.div>
  )
}

export default function Gallery({ photos }) {
  const [open, setOpen] = useState(null)
  const rows = []
  for (let i = 0; i < photos.length; i += 2) rows.push(photos.slice(i, i + 2))

  const nav = (d) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length))

  return (
    <section className="paper relative pb-20 pt-10">
      <div className="px-6 text-center">
        <motion.p
          className="font-hand text-[24px] text-crimson-light"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          snapshots of love
        </motion.p>
        <motion.h2
          className="mt-1 font-display text-[40px] font-bold uppercase leading-[0.95] tracking-[0.04em] text-pine"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          My Favorite
          <br />
          Moments
        </motion.h2>
        <div className="mt-3 flex items-center justify-center gap-2 text-gold" aria-hidden>
          <Sparkle size={10} /> <span className="font-body text-[11px] uppercase tracking-[0.26em] text-ink/60">tap a photo to look closer</span> <Sparkle size={10} />
        </div>
      </div>

      <div className="mt-10 space-y-10">
        {rows.map((row, r) => (
          <PhotoRow key={r} photos={row} startIndex={r * 2} onOpen={setOpen} />
        ))}
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onNav={nav} />}
      </AnimatePresence>
    </section>
  )
}
