import { useState } from 'react'
import { motion } from 'framer-motion'
import type { CafeMenuItem } from '@/types/cafe'
import { formatPrice } from '@/utils/format'
import { useCafeCart } from '@/store/cafeStore'
import { playSound } from '@/hooks/useCafeSound'
import DrinkExtras from './DrinkExtras'
import QuantitySelector from './QuantitySelector'

interface DrinkCardProps {
  item: CafeMenuItem
  currency?: string
  index?: number
}

export default function DrinkCard({ item, currency, index = 0 }: DrinkCardProps) {
  const [selectedExtras, setSelectedExtras] = useState<string[]>([])
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)
  const addItem = useCafeCart(s => s.addItem)

  const extras = item.extras ?? []

  const extrasTotal = extras
    .filter(e => selectedExtras.includes(e.id))
    .reduce((sum, e) => sum + e.priceInCents, 0)
  const lineTotal = (item.priceInCents + extrasTotal) * quantity

  const handleToggleExtra = (extraId: string) => {
    setSelectedExtras(prev =>
      prev.includes(extraId)
        ? prev.filter(id => id !== extraId)
        : [...prev, extraId]
    )
  }

  const handleAddToOrder = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(item, selectedExtras)
    }
    playSound('cafe-pour')
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1200)
    // Reset after adding
    setQuantity(1)
    setSelectedExtras([])
  }

  return (
    <motion.div
      className="cafe-card p-5 flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 20,
        delay: index * 0.08,
      }}
    >
      {/* Drink emoji + info */}
      <div className="flex items-start gap-4 mb-3">
        <motion.span
          className="text-5xl leading-none select-none"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
        >
          {item.image}
        </motion.span>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-semibold text-lg text-espresso leading-tight">
              {item.name}
            </h3>
            <span className="font-display font-bold text-caramel whitespace-nowrap">
              {formatPrice(item.priceInCents, currency)}
            </span>
          </div>
          <p className="text-kraft-600 text-sm mt-1 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      {/* Extras */}
      {extras.length > 0 && (
        <DrinkExtras
          extras={extras}
          selectedIds={selectedExtras}
          onToggle={handleToggleExtra}
          currency={currency}
        />
      )}

      {/* Quantity + Add to order */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-kraft-300/40">
        <QuantitySelector quantity={quantity} onChange={setQuantity} />
        <motion.button
          type="button"
          onClick={handleAddToOrder}
          whileTap={{ scale: 0.93 }}
          className={`
            px-4 py-2 rounded-xl font-display font-semibold text-sm transition-all
            ${justAdded
              ? 'bg-green-700/80 text-white'
              : 'bg-espresso text-cream hover:bg-kraft-800'
            }
          `}
        >
          {justAdded ? '✓ Added!' : `Add · ${formatPrice(lineTotal, currency)}`}
        </motion.button>
      </div>
    </motion.div>
  )
}
