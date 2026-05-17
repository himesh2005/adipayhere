import { useMemo } from 'react'
import { motion } from 'framer-motion'

const COUNT = 40

function rand(min, max) {
  return Math.random() * (max - min) + min
}

// Inspired by reactbits-style ambient sparkle backdrops.
export default function Sparkles() {
  const dots = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        id: i,
        top: rand(0, 100),
        left: rand(0, 100),
        size: rand(2, 6),
        delay: rand(0, 6),
        duration: rand(2.5, 5.5),
      })),
    []
  )

  return (
    <div className="sparkles" aria-hidden="true">
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className="sparkle"
          style={{
            top: `${d.top}%`,
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.4, 0.5],
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
