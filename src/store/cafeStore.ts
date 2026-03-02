import { create } from 'zustand'
import type { CafeCartItem, CafeMenuItem } from '@/types/cafe'

interface CafeCartState {
  items: CafeCartItem[]
  donorName: string
  donorEmail: string
  note: string
  isAnonymous: boolean

  // Actions
  addItem: (item: CafeMenuItem, selectedExtraIds?: string[]) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  toggleExtra: (itemId: string, extraId: string) => void
  setDonorName: (name: string) => void
  setDonorEmail: (email: string) => void
  setNote: (note: string) => void
  setIsAnonymous: (anon: boolean) => void
  clearCart: () => void

  // Derived
  totalInCents: () => number
  itemCount: () => number
}

function calcItemTotal(item: CafeCartItem): number {
  const extrasTotal = (item.item.extras ?? [])
    .filter(e => item.selectedExtraIds.includes(e.id))
    .reduce((sum, e) => sum + e.priceInCents, 0)
  return (item.item.priceInCents + extrasTotal) * item.quantity
}

export const useCafeCart = create<CafeCartState>((set, get) => ({
  items: [],
  donorName: '',
  donorEmail: '',
  note: '',
  isAnonymous: false,

  addItem: (menuItem, selectedExtraIds = []) => {
    set(state => {
      // Check if same item with same extras already in cart
      const existingIndex = state.items.findIndex(
        i => i.itemId === menuItem.id &&
          JSON.stringify([...i.selectedExtraIds].sort()) === JSON.stringify([...selectedExtraIds].sort())
      )

      if (existingIndex >= 0) {
        const updated = [...state.items]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        }
        return { items: updated }
      }

      return {
        items: [...state.items, {
          itemId: menuItem.id,
          item: menuItem,
          quantity: 1,
          selectedExtraIds,
        }],
      }
    })
  },

  removeItem: (itemId) => {
    set(state => ({
      items: state.items.filter((_, i) => {
        // Remove by index of first match
        const idx = state.items.findIndex(item => item.itemId === itemId)
        return i !== idx
      }),
    }))
  },

  updateQuantity: (itemId, quantity) => {
    if (quantity < 1) return
    set(state => ({
      items: state.items.map(item =>
        item.itemId === itemId ? { ...item, quantity } : item
      ),
    }))
  },

  toggleExtra: (itemId, extraId) => {
    set(state => ({
      items: state.items.map(item => {
        if (item.itemId !== itemId) return item
        const has = item.selectedExtraIds.includes(extraId)
        return {
          ...item,
          selectedExtraIds: has
            ? item.selectedExtraIds.filter(id => id !== extraId)
            : [...item.selectedExtraIds, extraId],
        }
      }),
    }))
  },

  setDonorName: (name) => set({ donorName: name }),
  setDonorEmail: (email) => set({ donorEmail: email }),
  setNote: (note) => set({ note }),
  setIsAnonymous: (anon) => set({ isAnonymous: anon }),
  clearCart: () => set({ items: [], donorName: '', donorEmail: '', note: '', isAnonymous: false }),

  totalInCents: () => get().items.reduce((sum, item) => sum + calcItemTotal(item), 0),
  itemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
}))

export { calcItemTotal }
