import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { CafeMascot as CafeMascotData } from '@/types/cafe'

interface CafeMascotProps {
  mascot: CafeMascotData
}

export default function CafeMascot({ mascot }: CafeMascotProps) {
  const [dismissed, setDismissed] = useState(false)

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 80, transition: { duration: 0.3 } }}
          transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.6 }}
          className="fixed bottom-0 right-0 z-30 flex items-end gap-0 pointer-events-auto"
          style={{ maxWidth: '420px' }}
        >
          {/* Speech bubble — floats to the left of the character */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 1.3, type: 'spring', stiffness: 300, damping: 20 }}
            className="mb-16 mr-[-8px] flex-shrink-0 max-w-[200px] cursor-pointer"
            onClick={() => setDismissed(true)}
            role="button"
            aria-label="Dismiss mascot"
          >
            <div
              className="relative rounded-2xl px-4 py-3 text-sm leading-relaxed text-espresso"
              style={{
                background: 'rgba(255, 248, 238, 0.95)',
                backdropFilter: 'blur(12px)',
                border: '1.5px solid rgba(60, 36, 21, 0.1)',
                boxShadow: '0 8px 32px rgba(60, 36, 21, 0.12)',
              }}
            >
              {mascot.message}

              {/* Dismiss hint */}
              <p
                className="mt-2 text-xs"
                style={{ color: '#3c2415', opacity: 0.35 }}
              >
                click to dismiss
              </p>

              {/* Bubble tail pointing right */}
              <div
                className="absolute top-1/2 -right-2"
                style={{
                  width: 0,
                  height: 0,
                  marginTop: '-6px',
                  borderTop: '6px solid transparent',
                  borderBottom: '6px solid transparent',
                  borderLeft: '10px solid rgba(255, 248, 238, 0.95)',
                }}
              />
            </div>
          </motion.div>

          {/* Character — large, game-UI style portrait */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            className="flex-shrink-0 cursor-pointer"
            onClick={() => setDismissed(true)}
          >
            <img
              src={mascot.image}
              alt="Cafe mascot"
              className="w-36 h-auto object-contain drop-shadow-2xl"
              style={{
                filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.3))',
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
