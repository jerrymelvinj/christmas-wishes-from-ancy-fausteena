// Inline SVG illustrations — no external images, always crisp.
import { useId, useMemo } from 'react'

export const C = {
  crimson: '#7B1113',
  crimsonLight: '#A3262A',
  crimsonDark: '#5A0C0E',
  pine: '#1D3B2A',
  pineLight: '#2F5A3F',
  pineLeaf: '#3F7350',
  cream: '#FBF6EE',
  creamDark: '#F1E6D4',
  gold: '#D4AF37',
  goldLight: '#E8CF7A',
  goldDark: '#A8862A',
  ink: '#3A2A22',
}

// Small deterministic RNG so decorative randomness is stable across renders.
export function rng(seed = 1) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/* ---------------- Ornaments ---------------- */
export function Ornament({ type = 'swirl', size = 52, className = '' }) {
  const cap = (
    <g>
      <circle cx="30" cy="5" r="3.2" fill="none" stroke={C.goldDark} strokeWidth="1.6" />
      <rect x="23.5" y="8" width="13" height="8" rx="1.8" fill={C.gold} />
      <rect x="23.5" y="8" width="13" height="2.2" rx="1" fill={C.goldLight} />
    </g>
  )
  const shine = <ellipse cx="22" cy="32" rx="5" ry="8" fill="#fff" opacity=".28" transform="rotate(25 22 32)" />
  let body
  if (type === 'swirl') {
    body = (
      <g>
        <circle cx="30" cy="40" r="22" fill={C.cream} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d="M30 40L30 18A22 22 0 0 1 41 21Q34 28 30 40Z" fill={C.crimson} transform={`rotate(${i * 45} 30 40)`} />
        ))}
        <circle cx="30" cy="40" r="22" fill="none" stroke={C.crimsonDark} strokeWidth="1" />
        <circle cx="30" cy="40" r="3" fill={C.cream} />
        {shine}
      </g>
    )
  } else if (type === 'finial') {
    body = (
      <g>
        <path d="M30 15C47 27 49 50 30 78 11 50 13 27 30 15Z" fill={C.crimson} />
        <path d="M17.5 38Q30 45 42.5 38" fill="none" stroke={C.gold} strokeWidth="3" />
        <path d="M19 50Q30 56 41 50" fill="none" stroke={C.cream} strokeWidth="2.2" strokeDasharray="1 4" strokeLinecap="round" />
        <path d="M22 60Q30 64 38 60" fill="none" stroke={C.gold} strokeWidth="2" />
        {shine}
      </g>
    )
  } else if (type === 'banded') {
    body = (
      <g>
        <circle cx="30" cy="40" r="21" fill="#F4E9D6" stroke={C.crimson} strokeWidth="1.5" />
        <path d="M10.5 35Q30 43 49.5 35" fill="none" stroke={C.crimson} strokeWidth="4" />
        <path d="M10.5 46Q30 54 49.5 46" fill="none" stroke={C.crimson} strokeWidth="4" />
        {[16, 23, 30, 37, 44].map((x, i) => (
          <circle key={x} cx={x} cy={40.5 + (i === 2 ? 3.6 : i % 4 === 0 ? 0.5 : 2.6)} r="1.6" fill={C.goldDark} />
        ))}
        {shine}
      </g>
    )
  } else {
    body = (
      <g>
        <circle cx="30" cy="40" r="21" fill={C.pineLight} />
        <path d="M10 41l5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5" fill="none" stroke={C.cream} strokeWidth="2.2" strokeLinejoin="round" />
        {[[20, 28], [38, 27], [30, 53], [17, 51], [43, 50]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill={C.gold} />
        ))}
        {shine}
      </g>
    )
  }
  return (
    <svg viewBox="0 0 60 80" width={size} height={(size * 80) / 60} className={className} aria-hidden>
      {body}
      {cap}
    </svg>
  )
}

/** Ornament hanging on a thread, gently swaying (CSS transform animation). */
export function HangingOrnament({ type, size, length = 40, delay = 0, duration = 3.4 }) {
  return (
    <div className="sway flex flex-col items-center" style={{ animationDelay: `${-delay}s`, animationDuration: `${duration}s` }}>
      <div style={{ height: length, width: 1.25, background: C.goldDark, opacity: 0.8 }} />
      <Ornament type={type} size={size} className="-mt-[2px] drop-shadow-[0_6px_6px_rgba(90,12,14,.18)]" />
    </div>
  )
}

/* ---------------- Small decorations ---------------- */
export function Star({ size = 16, color = C.gold, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <path d="M12 1.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.7l7.1-.6z" fill={color} />
    </svg>
  )
}

export function Sparkle({ size = 14, color = C.gold, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z" fill={color} />
    </svg>
  )
}

export function Snowflake({ size = 14, color = C.cream, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <g stroke={color} strokeWidth="1.6" strokeLinecap="round" fill="none">
        {[0, 60, 120].map((r) => (
          <g key={r} transform={`rotate(${r} 12 12)`}>
            <path d="M12 2v20M12 5l-2.5-2.5M12 5l2.5-2.5M12 19l-2.5 2.5M12 19l2.5 2.5" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function PineSprig({ size = 90, flip = false, className = '' }) {
  const needles = useMemo(() => {
    const out = []
    for (let i = 0; i < 15; i++) {
      const t = i / 14
      const x = 8 + t * 74
      const y = 52 - t * 34
      const len = 16 - t * 6
      out.push([x, y, x - 4 + len * 0.3, y - len], [x, y, x + len * 0.6, y + len * 0.7])
    }
    return out
  }, [])
  return (
    <svg viewBox="0 0 100 70" width={size} height={size * 0.7} className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden>
      <path d="M4 56Q46 40 90 14" stroke="#5b3a24" strokeWidth="2" fill="none" strokeLinecap="round" />
      {needles.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i % 3 ? C.pineLight : C.pine} strokeWidth="2" strokeLinecap="round" />
      ))}
      <circle cx="40" cy="44" r="4" fill={C.crimsonLight} />
      <circle cx="46" cy="47" r="3.4" fill={C.crimson} />
      <circle cx="44" cy="40" r="3" fill={C.crimsonLight} />
    </svg>
  )
}

export function Holly({ size = 80, className = '' }) {
  const leaf = 'M2 10Q8 2 14 6Q18 0 24 4Q30 0 34 6Q40 4 46 10Q40 16 34 14Q30 20 24 16Q18 20 14 14Q8 18 2 10Z'
  return (
    <svg viewBox="0 0 100 60" width={size} height={size * 0.6} className={className} aria-hidden>
      <g transform="translate(4 24) rotate(-18 24 10)">
        <path d={leaf} fill={C.pineLight} />
        <path d="M4 10H44" stroke={C.pineLeaf} strokeWidth="1.2" />
      </g>
      <g transform="translate(50 24) rotate(18 24 10)">
        <path d={leaf} fill={C.pine} />
        <path d="M4 10H44" stroke={C.pineLeaf} strokeWidth="1.2" />
      </g>
      <circle cx="44" cy="22" r="6" fill={C.crimsonLight} />
      <circle cx="56" cy="22" r="6" fill={C.crimson} />
      <circle cx="50" cy="13" r="6" fill={C.crimsonLight} />
      <circle cx="48" cy="11" r="1.6" fill="#fff" opacity=".5" />
      <circle cx="42" cy="20" r="1.6" fill="#fff" opacity=".5" />
    </svg>
  )
}

export function Bow({ size = 90, color = C.crimsonLight, knot = C.crimson, className = '' }) {
  return (
    <svg viewBox="0 0 100 70" width={size} height={size * 0.7} className={className} aria-hidden>
      <path d="M46 30C30 6 6 10 10 28c3 14 22 12 36 2Z" fill={color} />
      <path d="M54 30C70 6 94 10 90 28c-3 14-22 12-36 2Z" fill={color} />
      <path d="M44 34L30 66l10-4 6 7 4-30Z" fill={knot} />
      <path d="M56 34L70 66l-10-4-6 7-4-30Z" fill={knot} />
      <path d="M18 24c6-6 16-4 24 4" stroke="#fff" strokeOpacity=".25" strokeWidth="2" fill="none" />
      <rect x="42" y="23" width="16" height="15" rx="5" fill={knot} />
    </svg>
  )
}

export function BinderClip({ color = C.crimson, size = 22 }) {
  return (
    <svg viewBox="0 0 24 30" width={size} height={size * 1.25} aria-hidden>
      <path d="M6.5 13L4 2h16l-2.5 11" fill="none" stroke="#9a9a9a" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="2" y="11" width="20" height="15" rx="2.5" fill={color} />
      <rect x="2" y="11" width="20" height="4" rx="2" fill="#fff" opacity=".22" />
    </svg>
  )
}

/* ---------------- Santa ---------------- */
export function Santa({ size = 140, className = '' }) {
  return (
    <svg viewBox="0 0 140 150" width={size} height={(size * 150) / 140} className={className} aria-hidden>
      {/* little gift */}
      <g transform="translate(100 112)">
        <rect x="0" y="10" width="34" height="28" rx="2" fill={C.pineLight} />
        <rect x="-2" y="4" width="38" height="9" rx="2" fill={C.pine} />
        <rect x="14" y="4" width="6" height="34" fill={C.gold} />
        <path d="M17 4c-8-10-16-4-10 0zM17 4c8-10 16-4 10 0z" fill={C.gold} />
      </g>
      {/* body */}
      <path d="M22 150C22 104 42 88 66 88s44 16 44 62Z" fill={C.crimson} />
      <rect x="62" y="92" width="8" height="58" fill={C.cream} />
      <rect x="22" y="122" width="88" height="10" fill="#2b1b13" />
      <rect x="57" y="119" width="18" height="16" rx="2" fill="none" stroke={C.gold} strokeWidth="3" />
      <circle cx="28" cy="124" r="9" fill={C.pineLight} />
      <circle cx="104" cy="122" r="9" fill={C.pineLight} />
      {/* face */}
      <circle cx="66" cy="58" r="23" fill="#F6D3B5" />
      <path d="M41 58c-2 28 12 42 25 42s27-14 25-42c-6 10-14 13-25 13s-19-3-25-13Z" fill="#FFFDF8" stroke="#E6DACB" strokeWidth="1" />
      <ellipse cx="58.5" cy="69" rx="8.5" ry="4.2" fill="#fff" stroke="#E6DACB" strokeWidth=".8" />
      <ellipse cx="73.5" cy="69" rx="8.5" ry="4.2" fill="#fff" stroke="#E6DACB" strokeWidth=".8" />
      <circle cx="66" cy="64" r="4.4" fill="#E79A8A" />
      <path d="M55 56q3.5-3.5 7 0M70 56q3.5-3.5 7 0" stroke={C.ink} strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="51" cy="63" r="4" fill="#F2A9A0" opacity=".65" />
      <circle cx="81" cy="63" r="4" fill="#F2A9A0" opacity=".65" />
      {/* hat */}
      <path d="M42 46C44 20 70 6 94 22c8 6 14 16 18 30l-14-12c-10 6-34 8-56 6Z" fill={C.crimson} />
      <rect x="38" y="40" width="58" height="12" rx="6" fill={C.cream} />
      <circle cx="112" cy="54" r="8" fill={C.cream} />
    </svg>
  )
}

/* ---------------- Gift box ---------------- */
export function GiftBox({ size = 170, className = '' }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} aria-hidden>
      <ellipse cx="100" cy="192" rx="74" ry="6" fill="#000" opacity=".18" />
      <rect x="32" y="92" width="136" height="98" rx="4" fill={C.pineLight} />
      {[...Array(12)].map((_, i) => (
        <circle key={i} cx={48 + (i % 4) * 34 + (Math.floor(i / 4) % 2) * 17} cy={110 + Math.floor(i / 4) * 28} r="3" fill={C.cream} opacity=".55" />
      ))}
      <rect x="90" y="92" width="20" height="98" fill={C.gold} />
      <rect x="32" y="92" width="136" height="10" fill="#000" opacity=".12" />
      <g className="jiggle">
        <rect x="24" y="70" width="152" height="26" rx="4" fill={C.pine} />
        <rect x="90" y="70" width="20" height="26" fill={C.goldLight} />
        <path d="M100 70C80 36 52 46 64 64c6 9 24 8 36 6Z" fill={C.gold} />
        <path d="M100 70C120 36 148 46 136 64c-6 9-24 8-36 6Z" fill={C.gold} />
        <path d="M74 56c6-4 14-2 22 8" stroke="#fff" strokeOpacity=".35" strokeWidth="2.5" fill="none" />
        <circle cx="100" cy="68" r="8" fill={C.goldDark} />
      </g>
    </svg>
  )
}

/* ---------------- Dividers ---------------- */

/** A pine-branch garland drawn with hundreds of tiny needles, with berries & baubles. */
export function Garland({ seed = 7, hanging = true, className = '' }) {
  const data = useMemo(() => {
    const r = rng(seed)
    const W = 430
    const yAt = (x) => 24 + Math.sin(x / 36) * 5
    const greens = [C.pine, C.pineLight, C.pineLeaf, '#24472F']
    const needles = []
    for (let x = -12; x <= W + 12; x += 3.2) {
      const y = yAt(x)
      for (let k = 0; k < 4; k++) {
        const up = k % 2 === 0
        const deg = up ? -(25 + r() * 120) : 25 + r() * 120
        const a = (deg * Math.PI) / 180
        const len = 9 + r() * 11
        needles.push({
          x1: x, y1: y,
          x2: x + Math.cos(a) * len, y2: y + Math.sin(a) * len,
          c: greens[Math.floor(r() * greens.length)],
        })
      }
    }
    const berries = []
    for (let x = 20; x < W; x += 38 + r() * 20) {
      const y = yAt(x)
      berries.push([x, y - 2], [x + 5, y + 3], [x - 4, y + 4])
    }
    const baubles = []
    for (let x = 48; x < W; x += 84 + r() * 18) baubles.push({ x, y: yAt(x), gold: baubles.length % 2 === 0 })
    const drops = hanging ? [70, 175, 268, 360].map((x, i) => ({ x, y: yAt(x), len: 10 + (i % 2) * 10, c: i % 2 ? C.gold : C.crimsonLight })) : []
    return { needles, berries, baubles, drops }
  }, [seed, hanging])

  return (
    <svg viewBox="0 0 430 72" className={`block w-full ${className}`} preserveAspectRatio="xMidYMid slice" aria-hidden>
      {data.drops.map((d, i) => (
        <g key={`d${i}`}>
          <line x1={d.x} y1={d.y} x2={d.x} y2={d.y + d.len + 14} stroke={C.goldDark} strokeWidth="1" />
          <rect x={d.x - 3} y={d.y + d.len + 12} width="6" height="4" fill={C.gold} />
          <circle cx={d.x} cy={d.y + d.len + 23} r="8" fill={d.c} />
          <ellipse cx={d.x - 2.5} cy={d.y + d.len + 20} rx="2" ry="3" fill="#fff" opacity=".35" />
        </g>
      ))}
      {data.needles.map((n, i) => (
        <line key={i} x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} stroke={n.c} strokeWidth="1.7" strokeLinecap="round" />
      ))}
      {data.baubles.map((b, i) => (
        <g key={`b${i}`}>
          <circle cx={b.x} cy={b.y} r="6" fill={b.gold ? C.gold : C.cream} />
          <circle cx={b.x - 2} cy={b.y - 2} r="1.6" fill="#fff" opacity=".7" />
        </g>
      ))}
      {data.berries.map(([x, y], i) => (
        <circle key={`r${i}`} cx={x} cy={y} r="3.2" fill={i % 2 ? C.crimson : C.crimsonLight} />
      ))}
    </svg>
  )
}

/** Garland block that straddles two section colours. */
export function GarlandDivider({ top, bottom, seed }) {
  return (
    <div className="relative z-10" style={{ background: `linear-gradient(${top} 50%, ${bottom} 50%)` }}>
      <Garland seed={seed} className="h-[72px]" />
    </div>
  )
}

/** Torn / ripped paper edge between two colours. */
export function TornEdge({ top, bottom, seed = 3, height = 30 }) {
  const { d, core } = useMemo(() => {
    const r = rng(seed)
    const W = 430
    const pts = []
    let x = 0
    while (x < W) {
      pts.push([x, 7 + r() * 15])
      x += 5 + r() * 13
    }
    pts.push([W, 7 + r() * 15])
    const line = (dy) => pts.map(([px, py]) => `L${px.toFixed(1)} ${(py + dy).toFixed(1)}`).join(' ')
    return {
      d: `M0 ${height} ${line(0)} L${W} ${height} Z`,
      core: `M0 ${height} ${line(-3.5)} L${W} ${height} Z`,
    }
  }, [seed, height])
  return (
    <div style={{ background: top }} className="relative">
      <svg viewBox={`0 0 430 ${height}`} preserveAspectRatio="none" className="block w-full" style={{ height }} aria-hidden>
        <path d={core} fill="#FFFDF8" opacity=".85" />
        <path d={d} fill={bottom} />
      </svg>
    </div>
  )
}

/** Faint repeating bow outlines, like the reference's green panels. */
export function BowPattern({ color = '#FBF6EE', opacity = 0.07 }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <pattern id={id} width="120" height="120" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1.3" strokeOpacity={opacity * 10} transform="translate(20 22) scale(.8)">
            <path d="M46 30C30 6 6 10 10 28c3 14 22 12 36 2ZM54 30C70 6 94 10 90 28c-3 14-22 12-36 2ZM44 34L30 66l10-4 6 7 4-30ZM56 34L70 66l-10-4-6 7-4-30Z" />
            <rect x="42" y="23" width="16" height="15" rx="5" />
          </g>
          <g transform="translate(78 92)" fill={color} fillOpacity={opacity * 8}>
            <path d="M6 0C6.5 4 8 5.5 12 6 8 6.5 6.5 8 6 12 5.5 8 4 6.5 0 6 4 5.5 5.5 4 6 0Z" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity * 1.4} />
    </svg>
  )
}
