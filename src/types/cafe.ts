// ── Creator ──────────────────────────────────────────────

export interface CafeCreatorSocials {
  twitter?: string
  instagram?: string
  website?: string
  email?: string
}

export interface CafeMascot {
  image: string
  message: string
}

export interface CafeCreator {
  slug: string
  name: string
  tagline: string
  avatar: string
  currency: 'USD' | 'EUR' | 'GBP'
  menu: CafeMenuCategory[]
  socials?: CafeCreatorSocials
  mascot?: CafeMascot
  theme?: CafeTheme
}

// ── Menu ─────────────────────────────────────────────────

export interface CafeMenuCategory {
  id: string
  name: string
  emoji?: string
  items: CafeMenuItem[]
}

export interface CafeMenuItem {
  id: string
  name: string
  description: string
  image: string
  priceInCents: number
  extras?: CafeMenuItemExtra[]
}

export interface CafeMenuItemExtra {
  id: string
  name: string
  emoji?: string
  priceInCents: number
}

// ── Cart ─────────────────────────────────────────────────

export interface CafeCartItem {
  itemId: string
  item: CafeMenuItem
  quantity: number
  selectedExtraIds: string[]
}

// ── Order ────────────────────────────────────────────────

export interface CafeOrder {
  orderId: string
  creatorSlug: string
  items: CafeCartItem[]
  donorName: string
  donorEmail?: string
  note?: string
  totalInCents: number
  createdAt: string
  stripeSessionId: string
}

// ── Theme (future) ───────────────────────────────────────

export interface CafeTheme {
  accentColor?: string
  backgroundVariant?: 'kraft' | 'chalkboard' | 'marble'
}
