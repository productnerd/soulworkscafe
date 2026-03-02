import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCafeCart, calcItemTotal } from '@/store/cafeStore'
import { formatPrice } from '@/utils/format'
import CafeCheckout, { type CheckoutHook } from './CafeCheckout'

interface CafeCartProps {
  currency?: string
  creatorSlug: string
  useCheckout?: CheckoutHook
}

export default function CafeCart({ currency, creatorSlug, useCheckout }: CafeCartProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const items = useCafeCart(s => s.items)
  const totalInCents = useCafeCart(s => s.totalInCents)
  const itemCount = useCafeCart(s => s.itemCount)
  const removeItem = useCafeCart(s => s.removeItem)
  const updateQuantity = useCafeCart(s => s.updateQuantity)

  const count = itemCount()
  const total = totalInCents()

  if (count === 0 && !isOpen) return null

  return (
    <>
      {/* Floating cart button */}
      <AnimatePresence>
        {count > 0 && !isOpen && (
          <motion.button
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: 20 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-40 bg-espresso text-cream px-5 py-3 rounded-2xl shadow-lg hover:shadow-xl flex items-center gap-3 font-display font-semibold"
          >
            <span className="text-xl">☕</span>
            <span>{count} item{count !== 1 ? 's' : ''}</span>
            <span className="text-caramel">·</span>
            <span>{formatPrice(total, currency)}</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cart panel overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setIsOpen(false); setShowCheckout(false) }}
              className="fixed inset-0 bg-black/40 z-40"
            />

            {/* Cart sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-cream rounded-t-3xl max-h-[85vh] overflow-auto"
            >
              <div className="p-6">
                {/* Handle */}
                <div className="w-10 h-1 bg-kraft-300 rounded-full mx-auto mb-5" />

                {!showCheckout ? (
                  <>
                    <h2 className="font-display font-bold text-xl text-espresso mb-5">
                      Your Order
                    </h2>

                    {items.length === 0 ? (
                      <p className="text-kraft-500 text-center py-8">Your order is empty</p>
                    ) : (
                      <div className="space-y-4">
                        {items.map((cartItem, idx) => {
                          const selectedExtras = (cartItem.item.extras ?? [])
                            .filter(e => cartItem.selectedExtraIds.includes(e.id))
                          return (
                            <div key={`${cartItem.itemId}-${idx}`} className="flex gap-3 items-start">
                              <span className="text-2xl mt-0.5">{cartItem.item.image}</span>
                              <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <p className="font-display font-semibold text-espresso">
                                      {cartItem.item.name}
                                    </p>
                                    {selectedExtras.length > 0 && (
                                      <p className="text-xs text-kraft-600 mt-0.5">
                                        + {selectedExtras.map(e => e.name).join(', ')}
                                      </p>
                                    )}
                                  </div>
                                  <span className="font-display font-semibold text-caramel ml-2">
                                    {formatPrice(calcItemTotal(cartItem), currency)}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (cartItem.quantity <= 1) {
                                        removeItem(cartItem.itemId)
                                      } else {
                                        updateQuantity(cartItem.itemId, cartItem.quantity - 1)
                                      }
                                    }}
                                    className="w-6 h-6 rounded-full bg-kraft-200 text-espresso text-sm flex items-center justify-center"
                                  >
                                    {cartItem.quantity <= 1 ? '×' : '-'}
                                  </button>
                                  <span className="text-sm font-medium text-espresso w-4 text-center">
                                    {cartItem.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(cartItem.itemId, cartItem.quantity + 1)}
                                    className="w-6 h-6 rounded-full bg-kraft-200 text-espresso text-sm flex items-center justify-center"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}

                    {/* Total + CTA */}
                    {items.length > 0 && (
                      <div className="mt-6 pt-4 border-t border-kraft-200">
                        <div className="flex justify-between items-center mb-4">
                          <span className="font-display font-bold text-lg text-espresso">Total</span>
                          <span className="font-display font-bold text-lg text-caramel">
                            {formatPrice(total, currency)}
                          </span>
                        </div>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setShowCheckout(true)}
                          className="w-full py-3 rounded-xl bg-espresso text-cream font-display font-semibold text-lg hover:bg-kraft-800 transition-colors"
                        >
                          Proceed to Checkout
                        </motion.button>
                      </div>
                    )}
                  </>
                ) : (
                  <CafeCheckout
                    currency={currency}
                    creatorSlug={creatorSlug}
                    onBack={() => setShowCheckout(false)}
                    useCheckout={useCheckout}
                  />
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
