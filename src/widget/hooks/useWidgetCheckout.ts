import { useState } from 'react'
import type { CafeOrder } from '@/types/cafe'
import type { CheckoutParams } from '@/hooks/useStripeCheckoutStub'
import { useWidgetContext } from '../context/WidgetContext'

// TODO: Replace with real Stripe Checkout integration
export function useWidgetCheckout() {
  const [isLoading, setIsLoading] = useState(false)
  const { setView, setLastOrder } = useWidgetContext()

  const checkout = async (params: CheckoutParams) => {
    setIsLoading(true)

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    const sessionId = `stub_${Date.now()}`

    const order: CafeOrder = {
      orderId: `#${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      creatorSlug: params.creatorSlug,
      items: params.items,
      donorName: params.donorName,
      donorEmail: params.donorEmail,
      note: params.note,
      totalInCents: params.totalInCents,
      createdAt: new Date().toISOString(),
      stripeSessionId: sessionId,
    }

    setLastOrder(order)
    setIsLoading(false)
    setView('receipt')
  }

  return { checkout, isLoading }
}
