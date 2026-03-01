import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { CafeOrder } from '@/types/cafe'
import CafeBackground from '@/components/cafe/CafeBackground'
import CafeReceipt from '@/components/cafe/CafeReceipt'
import { useCafeCart } from '@/store/cafeStore'
import { playSound } from '@/hooks/useCafeSound'

export default function CafeReceiptPage() {
  const { creatorSlug } = useParams<{ creatorSlug: string }>()
  const navigate = useNavigate()
  const clearCart = useCafeCart(s => s.clearCart)

  useEffect(() => {
    const timer = setTimeout(() => playSound('cafe-paper'), 300)
    return () => clearTimeout(timer)
  }, [])

  const raw = sessionStorage.getItem('cafe_last_order')
  const order: CafeOrder | null = raw ? JSON.parse(raw) : null

  if (!order) {
    return (
      <CafeBackground>
        <div className="flex flex-col items-center justify-center min-h-screen px-4">
          <span className="text-6xl mb-4">🧾</span>
          <h1 className="font-display text-2xl font-bold text-espresso mb-2">
            No receipt found
          </h1>
          <p className="text-kraft-600 text-center mb-6">
            Looks like you haven't placed an order yet.
          </p>
          <button
            type="button"
            onClick={() => navigate(`/${creatorSlug}`)}
            className="px-6 py-2.5 rounded-xl bg-espresso text-cream font-display font-semibold hover:bg-kraft-800 transition-colors"
          >
            Visit the cafe
          </button>
        </div>
      </CafeBackground>
    )
  }

  const handleOrderAnother = () => {
    clearCart()
    sessionStorage.removeItem('cafe_last_order')
    navigate(`/${creatorSlug}`)
  }

  return (
    <CafeBackground>
      <CafeReceipt order={order} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="text-center pb-12"
      >
        <button
          type="button"
          onClick={handleOrderAnother}
          className="px-6 py-2.5 rounded-xl bg-espresso/80 text-cream font-display font-semibold hover:bg-espresso transition-colors"
        >
          ☕ Order another
        </button>
      </motion.div>
    </CafeBackground>
  )
}
