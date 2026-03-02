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

// TODO: Next iteration — "Order Ready" feature
// 1. Add "Order for <name>" label at top of receipt (like a real cafe call-out)
// 2. Add an "Order Ready!" button at the bottom of the receipt
// 3. On click: receipt slides down and disappears (slide-down exit animation)
// 4. Then the ordered products appear as 3D objects rotating in the center:
//    - Use Three.js / React Three Fiber for 3D product renders
//    - Each ordered item gets its own 3D model (coffee cup, tea cup, etc.) on a turntable
//    - Stagger item appearances with spring physics
//    - Add particle effects (steam, sparkles) for extra delight
//
// TODO: Loyalty punch card on receipt
// - Only shown when order.donorEmail is present (email now flows through checkout)
// - Create useLoyaltyStamps hook:
//   - localStorage key: cafe_loyalty_{creatorSlug}_{email}
//   - Value: { stampCount: number, lastUpdated: string }
//   - getStampCount(creatorSlug, email) → number
//   - addStamps(creatorSlug, email, drinksCount) → new count
//   - STAMPS_PER_CARD = 10
//   - Later: swap localStorage for Supabase edge function (cross-device persistence)
// - LoyaltyCard component (rendered below receipt, above torn edge):
//   - Grid of 10 stamp slots (2 rows x 5)
//   - Filled stamps: coffee-colored circles with stamp icon, each with slight random
//     rotation/offset/opacity for imperfect hand-stamped feel (seeded by index)
//   - Empty stamps: dotted outline circles
//   - Staggered mount animation per filled stamp (spring physics, delay per stamp)
//   - When all 10 filled: "Free drink!" celebration message + sparkle animation
// - Increment stamps on order completion in useStripeCheckoutStub + useWidgetCheckout
//   (count = sum of item quantities in the order)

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
