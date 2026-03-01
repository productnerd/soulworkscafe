import { motion } from 'framer-motion'
import type { CafeMenuItemExtra } from '@/types/cafe'
import { formatPrice } from '@/utils/format'

interface DrinkExtrasProps {
  extras: CafeMenuItemExtra[]
  selectedIds: string[]
  onToggle: (extraId: string) => void
  currency?: string
}

export default function DrinkExtras({ extras, selectedIds, onToggle, currency }: DrinkExtrasProps) {
  if (extras.length === 0) return null

  return (
    <div className="space-y-1.5 mt-3">
      <p className="text-xs text-kraft-600 font-medium uppercase tracking-wide">Extras</p>
      {extras.map(extra => {
        const isSelected = selectedIds.includes(extra.id)
        return (
          <motion.button
            key={extra.id}
            type="button"
            onClick={() => onToggle(extra.id)}
            whileTap={{ scale: 0.95 }}
            className={`
              w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors text-left
              ${isSelected
                ? 'bg-caramel/20 text-espresso border border-caramel/30'
                : 'bg-kraft-100/40 text-kraft-700 border border-transparent hover:bg-kraft-100/70'
              }
            `}
          >
            <span className="text-base">{extra.emoji ?? '+'}</span>
            <span className="flex-1">{extra.name}</span>
            <span className="text-xs font-medium opacity-70">
              +{formatPrice(extra.priceInCents, currency)}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
