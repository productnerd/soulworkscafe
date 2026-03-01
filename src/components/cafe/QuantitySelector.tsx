import { motion } from 'framer-motion'

interface QuantitySelectorProps {
  quantity: number
  onChange: (quantity: number) => void
}

export default function QuantitySelector({ quantity, onChange }: QuantitySelectorProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        className="w-8 h-8 rounded-full bg-kraft-300/60 text-espresso font-bold text-lg flex items-center justify-center hover:bg-kraft-300 transition-colors"
        aria-label="Decrease quantity"
      >
        -
      </button>
      <motion.span
        key={quantity}
        initial={{ scale: 1.3 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        className="text-espresso font-display font-semibold text-lg w-6 text-center"
      >
        {quantity}
      </motion.span>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        className="w-8 h-8 rounded-full bg-kraft-300/60 text-espresso font-bold text-lg flex items-center justify-center hover:bg-kraft-300 transition-colors"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}
