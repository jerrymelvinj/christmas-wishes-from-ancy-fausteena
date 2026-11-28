import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import EntryGate from './components/EntryGate'
import Hero from './components/Hero'
import Wishes from './components/Wishes'
import Gallery from './components/Gallery'
import Surprise from './components/Surprise'
import Footer from './components/Footer'
import { GarlandDivider, TornEdge, C } from './components/Art'

/* ============================================================
   ✏️  EDIT ME — swap in your own photos & captions here.
   Put image files in /public/photos and use '/photos/name.jpg',
   or paste any full image URL. Any count works (pairs per string).
   ============================================================ */
const FAMILY_PHOTOS = [
  { src: 'https://picsum.photos/seed/af-christmas-1/600/750', caption: 'Christmas morning chaos ♡', alt: 'Family on Christmas morning' },
  { src: 'https://picsum.photos/seed/af-christmas-2/600/750', caption: 'Cookie-baking day', alt: 'Baking cookies together' },
  { src: 'https://picsum.photos/seed/af-christmas-3/600/750', caption: 'Our little tree', alt: 'Decorated Christmas tree' },
  { src: 'https://picsum.photos/seed/af-christmas-4/600/750', caption: 'Sunday lunch, all of us', alt: 'Family lunch' },
  { src: 'https://picsum.photos/seed/af-christmas-5/600/750', caption: 'Wrapped up & cosy', alt: 'Cosy winter walk' },
  { src: 'https://picsum.photos/seed/af-christmas-6/600/750', caption: 'Laughing till it hurt', alt: 'Everyone laughing' },
]

// Heartfelt note cards. icon: 'holly' | 'star' | 'swirl' | 'finial' | 'banded' | 'dots'
const WISHES = [
  {
    title: 'To your whole family',
    message:
      'May your home be filled with the soft glow of fairy lights, the smell of something sweet in the oven, and the sound of the people you love laughing together.',
    signature: 'Ancy & Fausteena',
    icon: 'holly',
  },
  {
    title: 'A wish for the year ahead',
    message:
      'We pray that the peace of that first Christmas night settles over your home — quiet hearts, good health, and gentle, happy days all through the New Year.',
    signature: 'with love',
    icon: 'swirl',
  },
  {
    title: 'Thank you for being you',
    message:
      'For every kind word, every shared meal and every memory we have made together — thank you. You make our Christmas brighter just by being in it.',
    signature: 'always, A & F',
    icon: 'star',
  },
]

const BLESSING = {
  heading: 'a blessing for you',
  message:
    'May the Child born in Bethlehem fill your home with His peace, your hearts with His joy, and every day of the New Year with His abundant blessings.',
  footer: 'Merry Christmas & Happy 2027',
  signature: 'Ancy & Fausteena',
}

// Drop a soft instrumental MP3 at /public/music/christmas.mp3 (or paste a URL).
const MUSIC_SRC = '/music/christmas.mp3'

function MuteButton({ muted, onToggle }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] mx-auto max-w-[430px]">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onToggle()
        }}
        className="pointer-events-auto absolute right-3 top-[calc(0.75rem+env(safe-area-inset-top))] flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-pine/80 text-gold-light shadow-lg backdrop-blur transition-transform active:scale-90"
        aria-label={muted ? 'Unmute music' : 'Mute music'}
        aria-pressed={!muted}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" fillOpacity=".2" />
          {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />}
        </svg>
      </button>
    </div>
  )
}

export default function App() {
  const [gateOpen, setGateOpen] = useState(true) // the envelope overlay is showing
  const [revealed, setRevealed] = useState(false) // page content has been revealed at least once
  const [muted, setMuted] = useState(false)
  const [audioOk, setAudioOk] = useState(true)
  const audioRef = useRef(null)

  useEffect(() => {
    const a = new Audio(MUSIC_SRC)
    a.loop = true
    a.volume = 0.45
    a.preload = 'auto'
    const onErr = () => setAudioOk(false)
    a.addEventListener('error', onErr)
    audioRef.current = a
    return () => {
      a.pause()
      a.removeEventListener('error', onErr)
    }
  }, [])

  // Lock page scroll while the envelope is showing.
  useEffect(() => {
    document.body.style.overflow = gateOpen ? 'hidden' : ''
  }, [gateOpen])

  const startMusic = () => {
    const a = audioRef.current
    if (!a || !audioOk) return
    a.muted = muted
    if (a.paused) a.play().catch(() => {}) // runs inside the tap, so mobile browsers allow it
  }

  const toggleMute = () => {
    setMuted((m) => {
      const next = !m
      const a = audioRef.current
      if (a) {
        a.muted = next
        if (!next && !gateOpen && a.paused) a.play().catch(() => {})
      }
      return next
    })
  }

  const replay = () => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setGateOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative mx-auto min-h-screen max-w-[430px] overflow-x-clip bg-cream shadow-[0_0_80px_rgba(0,0,0,.55)]">
        <main>
          <Hero revealed={revealed} />
          <GarlandDivider top={C.cream} bottom={C.pine} seed={7} />
          <Wishes wishes={WISHES} />
          <TornEdge top={C.pine} bottom={C.cream} seed={4} />
          <Gallery photos={FAMILY_PHOTOS} />
          <TornEdge top={C.cream} bottom={C.crimson} seed={9} />
          <Surprise blessing={BLESSING} />
          <GarlandDivider top={C.crimson} bottom={C.pine} seed={12} />
          <Footer onReplay={replay} />
        </main>
      </div>

      <AnimatePresence>
        {gateOpen && (
          <EntryGate
            key="gate"
            onOpen={() => {
              startMusic()
              setTimeout(() => setRevealed(true), 2300)
            }}
            onDone={() => setGateOpen(false)}
          />
        )}
      </AnimatePresence>

      {audioOk && <MuteButton muted={muted} onToggle={toggleMute} />}
    </MotionConfig>
  )
}
