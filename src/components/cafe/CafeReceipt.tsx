import { motion } from 'framer-motion'
import type { CafeOrder } from '@/types/cafe'
import { formatPrice } from '@/utils/format'
import { calcItemTotal } from '@/store/cafeStore'

const BARISTA_NAMES = [
  'Moonbrew', 'Bean Wizard', 'Latte Larry', 'Captain Foam',
  'Espresso Express', 'The Grinder', 'Steamy Steve', 'Chai-lene',
]

function getBarista(orderId: string): string {
  let hash = 0
  for (const ch of orderId) hash = ((hash << 5) - hash + ch.charCodeAt(0)) | 0
  return BARISTA_NAMES[Math.abs(hash) % BARISTA_NAMES.length]
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

const lineVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0 },
}

export default function CafeReceipt({ order }: { order: CafeOrder }) {
  const barista = getBarista(order.orderId)

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.04, delayChildren: 0.2 }}
      className="pt-8 pb-4 px-4"
    >
      <div className="receipt rounded-t-lg px-6 py-8 max-w-xs mx-auto">
        {/* Header */}
        <motion.div variants={lineVariants} className="text-center mb-2">
          <pre className="text-xs leading-tight text-receipt-faded select-none">
{`  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
  *   *   *   *   *   *   *   *
  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~`}
          </pre>
        </motion.div>

        <motion.h1
          variants={lineVariants}
          className="text-center font-bold text-lg tracking-wide mb-1"
        >
          SOULWORKS CAFE
        </motion.h1>

        <motion.p
          variants={lineVariants}
          className="text-center text-xs text-receipt-faded mb-4"
        >
          Order {order.orderId}
        </motion.p>

        <motion.hr variants={lineVariants} className="receipt-separator" />

        {/* Date & Barista */}
        <motion.div variants={lineVariants} className="flex justify-between text-xs mb-1">
          <span>Date:</span>
          <span>{formatDate(order.createdAt)}</span>
        </motion.div>
        <motion.div variants={lineVariants} className="flex justify-between text-xs mb-1">
          <span>Barista:</span>
          <span>{barista}</span>
        </motion.div>
        <motion.div variants={lineVariants} className="flex justify-between text-xs">
          <span>Guest:</span>
          <span>{order.donorName}</span>
        </motion.div>

        <motion.hr variants={lineVariants} className="receipt-separator" />

        {/* Line items */}
        {order.items.map((cartItem, idx) => {
          const selectedExtras = (cartItem.item.extras ?? [])
            .filter(e => cartItem.selectedExtraIds.includes(e.id))
          return (
            <motion.div key={idx} variants={lineVariants} className="mb-2">
              <div className="flex justify-between text-sm">
                <span>
                  {cartItem.quantity}x {cartItem.item.name}
                </span>
                <span>{formatPrice(calcItemTotal(cartItem))}</span>
              </div>
              {selectedExtras.map(extra => (
                <div key={extra.id} className="flex justify-between text-xs text-receipt-faded pl-4">
                  <span>+ {extra.name}</span>
                  <span>{formatPrice(extra.priceInCents)}</span>
                </div>
              ))}
            </motion.div>
          )
        })}

        <motion.hr variants={lineVariants} className="receipt-separator" />

        {/* Total */}
        <motion.div variants={lineVariants} className="flex justify-between font-bold text-sm mb-1">
          <span>TOTAL</span>
          <span>{formatPrice(order.totalInCents)}</span>
        </motion.div>

        <motion.hr variants={lineVariants} className="receipt-separator" />

        {/* Note */}
        {order.note && (
          <motion.div variants={lineVariants} className="mb-3">
            <p className="text-xs text-receipt-faded mb-0.5">Note:</p>
            <p className="text-xs italic">"{order.note}"</p>
          </motion.div>
        )}

        {/* Footer */}
        <motion.div variants={lineVariants} className="text-center mt-4">
          <p className="text-xs text-receipt-faded mb-2">
            Thank you for supporting!
          </p>
          <p className="text-xs text-receipt-faded">
            ☕ Made with soul ☕
          </p>
        </motion.div>

        <motion.div variants={lineVariants} className="text-center mt-4">
          <pre className="text-xs leading-tight text-receipt-faded select-none">
{`  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
  *   *   *   *   *   *   *   *
  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~`}
          </pre>
        </motion.div>
      </div>

      {/* Torn edge */}
      <div className="receipt-torn-edge max-w-xs mx-auto" />
    </motion.div>
  )
}
