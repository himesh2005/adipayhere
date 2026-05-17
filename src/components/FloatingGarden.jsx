import { useMemo } from 'react'
import { motion } from 'framer-motion'

const HEART_COUNT = 18
const ROSE_COUNT = 10

function rand(min, max) {
  return Math.random() * (max - min) + min
}

export default function FloatingGarden() {
  const hearts = useMemo(
    () =>
      Array.from({ length: HEART_COUNT }, (_, i) => ({
        id: `h-${i}`,
        left: rand(0, 100),
        size: rand(14, 32),
        duration: rand(9, 18),
        delay: rand(0, 8),
        drift: rand(-40, 40),
        hue: ['#ff3d77', '#ff5b8a', '#e6194b', '#ff85aa', '#ffb3c7'][i % 5],
        opacity: rand(0.55, 0.95),
      })),
    []
  )

  const roses = useMemo(
    () =>
      Array.from({ length: ROSE_COUNT }, (_, i) => ({
        id: `r-${i}`,
        left: rand(0, 100),
        size: rand(22, 44),
        duration: rand(12, 22),
        delay: rand(0, 10),
        drift: rand(-60, 60),
        spin: rand(120, 360) * (i % 2 === 0 ? 1 : -1),
        opacity: rand(0.6, 0.95),
      })),
    []
  )

  return (
    <div className="garden" aria-hidden="true">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="float-item"
          initial={{ y: '110vh', x: 0, opacity: 0 }}
          animate={{
            y: '-15vh',
            x: [0, h.drift, -h.drift, 0],
            opacity: [0, h.opacity, h.opacity, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: `${h.left}%`,
            width: h.size,
            height: h.size,
          }}
        >
          <HeartSVG color={h.hue} />
        </motion.div>
      ))}

      {roses.map((r) => (
        <motion.div
          key={r.id}
          className="float-item"
          initial={{ y: '110vh', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '-15vh',
            x: [0, r.drift, -r.drift, 0],
            rotate: r.spin,
            opacity: [0, r.opacity, r.opacity, 0],
          }}
          transition={{
            duration: r.duration,
            delay: r.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: `${r.left}%`,
            width: r.size,
            height: r.size,
          }}
        >
          <RoseSVG />
        </motion.div>
      ))}
    </div>
  )
}

function HeartSVG({ color = '#ff3d77' }) {
  return (
    <svg viewBox="0 0 32 32" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`hg-${color}`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="60%" stopColor={color} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} stopOpacity="1" />
        </radialGradient>
      </defs>
      <path
        d="M16 28s-11-6.7-11-15a6 6 0 0 1 11-3.2A6 6 0 0 1 27 13c0 8.3-11 15-11 15z"
        fill={`url(#hg-${color})`}
        stroke={color}
        strokeWidth="0.6"
      />
    </svg>
  )
}

function RoseSVG() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="petalGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffd1de" />
          <stop offset="55%" stopColor="#ff4f7e" />
          <stop offset="100%" stopColor="#a3134a" />
        </radialGradient>
        <linearGradient id="leafGrad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#3da66f" />
          <stop offset="100%" stopColor="#1f6e46" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path d="M32 36 Q34 50 30 60" stroke="#1f6e46" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M32 46 Q20 44 16 52 Q26 54 32 48 Z" fill="url(#leafGrad)" />
      <path d="M32 52 Q44 50 48 58 Q38 60 32 54 Z" fill="url(#leafGrad)" />

      {/* Outer petals */}
      <g>
        <circle cx="32" cy="28" r="18" fill="url(#petalGrad)" opacity="0.95" />
        <path d="M14 28 Q22 14 32 16 Q40 14 50 28 Q40 42 32 40 Q22 42 14 28 Z" fill="url(#petalGrad)" opacity="0.5" />
      </g>

      {/* Inner spiral petals */}
      <g stroke="#8a0d3a" strokeWidth="0.8" fill="none" opacity="0.7">
        <path d="M24 28 Q32 18 40 28 Q32 36 24 28 Z" />
        <path d="M27 28 Q32 22 37 28 Q32 32 27 28 Z" />
      </g>
      <circle cx="32" cy="28" r="3" fill="#5c0a2d" />
    </svg>
  )
}
