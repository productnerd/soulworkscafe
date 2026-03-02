import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { CafeCartItem, CafeOrder } from '@/types/cafe'

export interface CheckoutParams {
  creatorSlug: string
  items: CafeCartItem[]
  donorName: string
  donorEmail?: string
  note?: string
  totalInCents: number
}

// TODO: Replace with real Stripe Checkout integration
export function useStripeCheckoutStub() {
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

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

    sessionStorage.setItem('cafe_last_order', JSON.stringify(order))

    setIsLoading(false)
    navigate(`/${params.creatorSlug}/receipt`)
  }

  return { checkout, isLoading }
}
