import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { WidgetProvider } from './context/WidgetContext'
import { useWidgetCreator } from './hooks/useWidgetCreator'
import FloatingButton from './FloatingButton'
import WidgetModal from './WidgetModal'
import WidgetRouter from './WidgetRouter'

interface WidgetAppProps {
  creatorSlug: string
  baseUrl: string
}

export default function WidgetApp({ creatorSlug, baseUrl }: WidgetAppProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { creator, loading, error } = useWidgetCreator(creatorSlug, baseUrl)

  return (
    <WidgetProvider creatorSlug={creatorSlug} baseUrl={baseUrl}>
      <FloatingButton onClick={() => setIsOpen(true)} />

      <AnimatePresence>
        {isOpen && (
          <WidgetModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
            {loading && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '300px',
                fontFamily: '"Fredoka", sans-serif',
                color: '#3c2415',
                fontSize: '18px',
              }}>
                <span style={{ fontSize: '32px', marginRight: '12px' }}>☕</span>
                Brewing your menu...
              </div>
            )}

            {error && (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '300px',
                fontFamily: '"Fredoka", sans-serif',
                color: '#3c2415',
                textAlign: 'center',
                padding: '24px',
              }}>
                <span style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</span>
                <p style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>
                  Cafe not found
                </p>
                <p style={{ fontSize: '14px', opacity: 0.7 }}>
                  {error}
                </p>
              </div>
            )}

            {creator && <WidgetRouter creator={creator} />}
          </WidgetModal>
        )}
      </AnimatePresence>
    </WidgetProvider>
  )
}
