import { createContext, useContext, useState, type ReactNode } from 'react'
import type { CafeOrder } from '@/types/cafe'

export type WidgetView = 'menu' | 'receipt'

interface WidgetContextValue {
  creatorSlug: string
  baseUrl: string
  view: WidgetView
  setView: (view: WidgetView) => void
  lastOrder: CafeOrder | null
  setLastOrder: (order: CafeOrder) => void
}

const WidgetCtx = createContext<WidgetContextValue | null>(null)

export function useWidgetContext() {
  const ctx = useContext(WidgetCtx)
  if (!ctx) throw new Error('useWidgetContext must be used within WidgetProvider')
  return ctx
}

interface WidgetProviderProps {
  creatorSlug: string
  baseUrl: string
  children: ReactNode
}

export function WidgetProvider({ creatorSlug, baseUrl, children }: WidgetProviderProps) {
  const [view, setView] = useState<WidgetView>('menu')
  const [lastOrder, setLastOrder] = useState<CafeOrder | null>(null)

  return (
    <WidgetCtx.Provider value={{ creatorSlug, baseUrl, view, setView, lastOrder, setLastOrder }}>
      {children}
    </WidgetCtx.Provider>
  )
}
