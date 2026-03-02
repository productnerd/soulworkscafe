import { motion } from 'framer-motion'
import { useCafeCart } from '@/store/cafeStore'
import { useStripeCheckoutStub, type CheckoutParams } from '@/hooks/useStripeCheckoutStub'
import { formatPrice } from '@/utils/format'
import { playSound } from '@/hooks/useCafeSound'

export type CheckoutHook = () => {
  checkout: (params: CheckoutParams) => void
  isLoading: boolean
}

interface CafeCheckoutProps {
  currency?: string
  creatorSlug: string
  onBack: () => void
  useCheckout?: CheckoutHook
}

export default function CafeCheckout({ currency, creatorSlug, onBack, useCheckout }: CafeCheckoutProps) {
  const items = useCafeCart(s => s.items)
  const totalInCents = useCafeCart(s => s.totalInCents)
  const donorName = useCafeCart(s => s.donorName)
  const donorEmail = useCafeCart(s => s.donorEmail)
  const note = useCafeCart(s => s.note)
  const isAnonymous = useCafeCart(s => s.isAnonymous)
  const setDonorName = useCafeCart(s => s.setDonorName)
  const setDonorEmail = useCafeCart(s => s.setDonorEmail)
  const setNote = useCafeCart(s => s.setNote)
  const setIsAnonymous = useCafeCart(s => s.setIsAnonymous)

  const checkoutHook = useCheckout ?? useStripeCheckoutStub
  const { checkout, isLoading } = checkoutHook()
  const total = totalInCents()

  const handlePlaceOrder = () => {
    playSound('cafe-register')
    checkout({
      creatorSlug,
      items,
      donorName: isAnonymous ? 'Anonymous' : (donorName.trim() || 'Anonymous'),
      donorEmail: isAnonymous ? undefined : (donorEmail.trim() || undefined),
      note: note.trim() || undefined,
      totalInCents: total,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <button
        type="button"
        onClick={onBack}
        className="text-kraft-600 text-sm mb-4 hover:text-espresso transition-colors"
      >
        ← Back to order
      </button>

      <h2 className="font-display font-bold text-xl text-espresso mb-6">
        Checkout
      </h2>

      {/* Name */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-kraft-700 mb-1.5">
          Your name
        </label>
        <input
          type="text"
          value={donorName}
          onChange={e => setDonorName(e.target.value)}
          disabled={isAnonymous}
          placeholder="What should we call you?"
          className="w-full px-4 py-2.5 rounded-xl bg-white/60 border border-kraft-300/50 text-espresso placeholder:text-kraft-400 focus:outline-none focus:ring-2 focus:ring-caramel/30 focus:border-caramel/50 disabled:opacity-40"
        />
        <label className="flex items-center gap-2 mt-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isAnonymous}
            onChange={e => setIsAnonymous(e.target.checked)}
            className="rounded accent-caramel"
          />
          <span className="text-sm text-kraft-600">Stay anonymous</span>
        </label>
      </div>

      {/* Email (optional, for loyalty stamps) */}
      {!isAnonymous && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-kraft-700 mb-1.5">
            Your email <span className="text-kraft-400">(optional)</span>
          </label>
          <input
            type="email"
            value={donorEmail}
            onChange={e => setDonorEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-2.5 rounded-xl bg-white/60 border border-kraft-300/50 text-espresso placeholder:text-kraft-400 focus:outline-none focus:ring-2 focus:ring-caramel/30 focus:border-caramel/50"
          />
          <p className="text-xs text-kraft-400 mt-1">
            No spam, only good vibes
          </p>
        </div>
      )}

      {/* Note */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-kraft-700 mb-1.5">
          Leave a note <span className="text-kraft-400">(optional)</span>
        </label>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          maxLength={200}
          rows={3}
          placeholder="Say something nice..."
          className="w-full px-4 py-2.5 rounded-xl bg-white/60 border border-kraft-300/50 text-espresso placeholder:text-kraft-400 focus:outline-none focus:ring-2 focus:ring-caramel/30 focus:border-caramel/50 resize-none"
        />
        <p className="text-xs text-kraft-400 text-right mt-1">
          {note.length}/200
        </p>
      </div>

      {/* Place order */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.96 }}
        onClick={handlePlaceOrder}
        disabled={isLoading}
        className="w-full py-3.5 rounded-xl bg-espresso text-cream font-display font-semibold text-lg hover:bg-kraft-800 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="inline-block"
            >
              ☕
            </motion.span>
            Brewing...
          </>
        ) : (
          <>Place Order · {formatPrice(total, currency)}</>
        )}
      </motion.button>
    </motion.div>
  )
}
