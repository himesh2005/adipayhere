import { motion } from 'framer-motion'
import PeekCat from './components/PeekCat.jsx'
import MemeCats from './components/MemeCats.jsx'
import LoveStrip from './components/LoveStrip.jsx'
import FloatingGarden from './components/FloatingGarden.jsx'
import Sparkles from './components/Sparkles.jsx'
import './App.css'

export default function App() {
  return (
    <div className="stage">
      <FloatingGarden />
      <Sparkles />
      <MemeCats />

      <main className="content">
        <motion.div
          className="headline-wrap"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          <span className="eyebrow">a tiny note for you</span>

          <h1 className="headline">
            <span className="line">Hey <span className="name">Adi</span>!</span>
            <span className="line">you don't have to pay for it,</span>
            <span className="line accent">
              it was always on me <span className="heart-inline">♥</span>
            </span>
          </h1>

          <p className="subnote">
            <span className="heart-tiny">♥</span>
            consider this a hug, not a bill
            <span className="heart-tiny">♥</span>
          </p>

          <LoveStrip />

          <PeekCat />
        </motion.div>
      </main>
    </div>
  )
}
