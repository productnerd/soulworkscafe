import { motion } from 'framer-motion'
import type { CafeCreator } from '@/types/cafe'

export default function CafeHeader({ creator }: { creator: CafeCreator }) {
  return (
    <motion.header
      className="text-center pt-12 pb-8 px-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    >
      <motion.div
        className="text-6xl mb-4"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.1 }}
      >
        {creator.avatar}
      </motion.div>
      <h1 className="font-display text-3xl md:text-4xl font-bold text-espresso mb-2">
        {creator.name}
      </h1>
      <p className="text-kraft-700 text-lg max-w-md mx-auto">
        {creator.tagline}
      </p>
    </motion.header>
  )
}
