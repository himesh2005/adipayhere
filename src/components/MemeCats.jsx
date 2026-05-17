import { motion } from 'framer-motion'

// Real cat photos pulled from cataas.com (free Cat-as-a-Service API) so we
// get actual cat memes instead of vector drawings. `pos` is a CSS hook so
// the stylesheet can hide the middle row on phones where it would collide
// with the headline.
const CATS = [
  {
    key: 'love',
    pos: 'tl',
    src: 'https://cataas.com/cat/cute?width=240&height=240&type=square',
    caption: 'in love~',
    anim: { y: [0, -10, 0], rotate: [0, -4, 0, 4, 0] },
    duration: 4,
  },
  {
    key: 'pop',
    pos: 'tr',
    src: 'https://cataas.com/cat/says/POP?fontSize=46&fontColor=white&width=240&height=240&type=square',
    caption: 'POP',
    anim: { scaleX: [1, 1.06, 1], scaleY: [1, 0.94, 1] },
    duration: 0.65,
  },
  {
    key: 'loaf',
    pos: 'bl',
    src: 'https://cataas.com/cat?width=240&height=240&type=square',
    caption: 'just vibing',
    anim: { y: [0, -6, 0] },
    duration: 3.4,
  },
  {
    key: 'blep',
    pos: 'br',
    src: 'https://cataas.com/cat/cute?width=240&height=240&type=square',
    caption: 'blep :p',
    anim: { rotate: [-4, 4, -4] },
    duration: 5,
  },
  {
    key: 'crying',
    pos: 'ml',
    src: 'https://cataas.com/cat/says/no pay pls?fontSize=34&fontColor=white&width=240&height=240&type=square',
    caption: 'no pay pls',
    anim: { y: [0, -6, 0], rotate: [-2, 2, -2] },
    duration: 4.5,
  },
  {
    key: 'smitten',
    pos: 'mr',
    src: 'https://cataas.com/cat/says/love u?fontSize=44&fontColor=white&width=240&height=240&type=square',
    caption: 'love u',
    anim: { y: [0, -8, 0], rotate: [3, -3, 3] },
    duration: 4.8,
  },
]

export default function MemeCats() {
  return (
    <div className="meme-cats" aria-hidden="true">
      {CATS.map((c) => (
        <motion.div
          key={c.key}
          className={`meme-cat meme-cat--${c.pos}`}
          animate={c.anim}
          transition={{ duration: c.duration, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            className="meme-cat-img"
            src={c.src}
            alt=""
            loading="lazy"
            onError={(e) => {
              const fallback = 'https://cataas.com/cat?width=240&height=240&type=square'
              if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback
            }}
          />
          <span className="caption">{c.caption}</span>
        </motion.div>
      ))}
    </div>
  )
}
