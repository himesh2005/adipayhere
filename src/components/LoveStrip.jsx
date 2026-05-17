import { motion } from 'framer-motion'

// Inline strip of mini cat memes + hearts to fill the empty middle space.
// Uses cataas.com square crops so they tile nicely in a row.
const STRIP_CATS = [
  {
    key: 's1',
    src: 'https://cataas.com/cat/cute?width=200&height=200&type=square&i=1',
    caption: 'mwah',
  },
  {
    key: 's2',
    src: 'https://cataas.com/cat/says/<3?fontSize=70&fontColor=white&width=200&height=200&type=square',
    caption: 'yours',
  },
  {
    key: 's3',
    src: 'https://cataas.com/cat?width=200&height=200&type=square&i=3',
    caption: 'purr',
  },
]

const STRIP_FALLBACK = 'https://cataas.com/cat?width=200&height=200&type=square'

export default function LoveStrip() {
  return (
    <div className="love-strip" aria-hidden="true">
      <div className="love-hearts-row">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            className={`strip-heart ${i === 2 ? 'big' : ''}`}
            animate={{
              scale: [1, 1.25, 1],
              y: [0, -4, 0],
            }}
            transition={{
              duration: 1.4 + i * 0.1,
              repeat: Infinity,
              delay: i * 0.18,
              ease: 'easeInOut',
            }}
          >
            ♥
          </motion.span>
        ))}
      </div>

      <div className="love-cats-row">
        {STRIP_CATS.map((c, idx) => (
          <motion.div
            key={c.key}
            className="strip-cat"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{
              opacity: 1,
              y: [0, -5, 0],
              scale: 1,
              rotate: [0, idx % 2 === 0 ? 3 : -3, 0],
            }}
            transition={{
              duration: 3.6 + idx * 0.3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: idx * 0.2,
            }}
          >
            <img
              src={c.src}
              alt=""
              loading="lazy"
              onError={(e) => {
                if (e.currentTarget.src !== STRIP_FALLBACK) {
                  e.currentTarget.src = STRIP_FALLBACK
                }
              }}
            />
            <span className="strip-cat-caption">{c.caption}</span>
          </motion.div>
        ))}
      </div>

      <div className="love-tagline">
        <span className="strip-heart">♥</span>
        sealed with a purr
        <span className="strip-heart">♥</span>
      </div>
    </div>
  )
}
