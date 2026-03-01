import type { ReactNode } from 'react'

export default function CafeBackground({ children }: { children: ReactNode }) {
  return (
    <div className="cafe-bg min-h-screen">
      {children}
    </div>
  )
}
