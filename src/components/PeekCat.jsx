import { motion } from 'framer-motion'

// A real cute kitten photo framed in a soft circle. On mobile this sits
// centered above the headline, on desktop it peeks in from the top-right.
// Animation is a gentle in-place pop + idle bob (no big off-screen drop).
const PEEK_SRC = `https://cataas.com/cat/cute?width=480&height=480&type=square&t=${Date.now()}`
const PEEK_FALLBACK = 'https://cataas.com/cat?width=480&height=480&type=square'

export default function PeekCat() {
  return (
    <div className="peek-cat-wrap" aria-hidden="true">
      <motion.div
        className="peek-cat-bubble"
        initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
        animate={{
          scale: [0.6, 1.08, 1, 1.05, 1],
          opacity: [0, 1, 1, 1, 1],
          rotate: [-8, 0, 2, -2, 0],
          y: [0, 0, -6, 0, 0],
        }}
        transition={{
          duration: 4.5,
          times: [0, 0.18, 0.5, 0.78, 1],
          repeat: Infinity,
          repeatDelay: 1.4,
          ease: 'easeInOut',
        }}
      >
        <img
          src={PEEK_SRC}
          alt=""
          onError={(e) => {
            if (e.currentTarget.src !== PEEK_FALLBACK) {
              e.currentTarget.src = PEEK_FALLBACK
            }
          }}
        />
        <span className="peek-heart" aria-hidden="true">♥</span>
      </motion.div>
    </div>
  )
}
