import { motion } from 'framer-motion'
import type { CafeMenuCategory } from '@/types/cafe'
import DrinkCard from './DrinkCard'

interface CafeMenuProps {
  menu: CafeMenuCategory[]
  currency?: string
}

export default function CafeMenu({ menu, currency }: CafeMenuProps) {
  let itemIndex = 0

  return (
    <div className="px-4 pb-32 max-w-2xl mx-auto space-y-10">
      {menu.map((category, catIdx) => (
        <motion.section
          key={category.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: catIdx * 0.15 }}
        >
          {/* Category heading */}
          <div className="flex items-center gap-3 mb-5">
            {category.emoji && (
              <span className="text-2xl">{category.emoji}</span>
            )}
            <h2 className="font-display font-bold text-xl text-espresso">
              {category.name}
            </h2>
            <div className="flex-1 h-px bg-espresso/15" />
          </div>

          {/* Items grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category.items.map(item => {
              const idx = itemIndex++
              return (
                <DrinkCard
                  key={item.id}
                  item={item}
                  currency={currency}
                  index={idx}
                />
              )
            })}
          </div>
        </motion.section>
      ))}
    </div>
  )
}
