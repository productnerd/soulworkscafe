import { motion, AnimatePresence } from 'framer-motion'
import { useCafeCart } from '@/store/cafeStore'

interface FloatingButtonProps {
  onClick: () => void
}

export default function FloatingButton({ onClick }: FloatingButtonProps) {
  const itemCount = useCafeCart(s => s.itemCount)
  const count = itemCount()

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 999998,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 20px',
        borderRadius: '16px',
        border: 'none',
        cursor: 'pointer',
        fontFamily: '"Fredoka", sans-serif',
        fontWeight: 600,
        fontSize: '15px',
        backgroundColor: '#3c2415',
        color: '#fff8ee',
        boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
      }}
    >
      <span style={{ fontSize: '22px' }}>☕</span>
      <span>Support me</span>
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            style={{
              backgroundColor: '#c8884e',
              color: '#fff',
              borderRadius: '999px',
              padding: '1px 8px',
              fontSize: '13px',
              fontWeight: 700,
              marginLeft: '2px',
            }}
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
