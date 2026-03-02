import { motion } from 'framer-motion'
import type { CafeCreator } from '@/types/cafe'
import { useCafeCart } from '@/store/cafeStore'
import { useWidgetContext } from './context/WidgetContext'
import { useWidgetCheckout } from './hooks/useWidgetCheckout'
import CafeHeader from '@/components/cafe/CafeHeader'
import CafeMenu from '@/components/cafe/CafeMenu'
import CafeCart from '@/components/cafe/CafeCart'
import CafeReceipt from '@/components/cafe/CafeReceipt'

interface WidgetRouterProps {
  creator: CafeCreator
}

export default function WidgetRouter({ creator }: WidgetRouterProps) {
  const { view, setView, lastOrder } = useWidgetContext()
  const clearCart = useCafeCart(s => s.clearCart)

  if (view === 'receipt' && lastOrder) {
    return (
      <>
        <CafeReceipt order={lastOrder} />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center py-8"
        >
          <button
            type="button"
            onClick={() => {
              clearCart()
              setView('menu')
            }}
            className="px-6 py-2.5 rounded-xl bg-espresso/80 text-cream font-display font-semibold hover:bg-espresso transition-colors"
            style={{ border: 'none', cursor: 'pointer' }}
          >
            ☕ Order another
          </button>
        </motion.div>
      </>
    )
  }

  return (
    <>
      <CafeHeader creator={creator} />
      <CafeMenu menu={creator.menu} currency={creator.currency} socials={creator.socials} />
      <CafeCart
        currency={creator.currency}
        creatorSlug={creator.slug}
        useCheckout={useWidgetCheckout}
      />
    </>
  )
}
