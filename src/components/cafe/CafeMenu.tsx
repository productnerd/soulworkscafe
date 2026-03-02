import { motion } from 'framer-motion'
import type { CafeMenuCategory, CafeCreatorSocials } from '@/types/cafe'
import DrinkCard from './DrinkCard'

interface CafeMenuProps {
  menu: CafeMenuCategory[]
  currency?: string
  socials?: CafeCreatorSocials
}

export default function CafeMenu({ menu, currency, socials }: CafeMenuProps) {
  let itemIndex = 0

  const hasSocials = socials && (socials.twitter || socials.instagram || socials.website || socials.email)

  return (
    <div className="px-4 pb-32 max-w-2xl mx-auto space-y-10">
      {menu.map((category, catIdx) => (
        <motion.section
          key={category.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: catIdx * 0.15 }}
        >
          {/* Category heading */}
          <div className="flex items-center gap-3 mb-5">
            {category.emoji && (
              <span className="text-2xl">{category.emoji}</span>
            )}
            <h2 className="font-display font-bold text-xl text-espresso">
              {category.name}
            </h2>
            <div className="flex-1 h-px bg-espresso/15" />
          </div>

          {/* Items grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category.items.map(item => {
              const idx = itemIndex++
              return (
                <DrinkCard
                  key={item.id}
                  item={item}
                  currency={currency}
                  index={idx}
                />
              )
            })}
          </div>
        </motion.section>
      ))}

      {/* Social links */}
      {hasSocials && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: menu.length * 0.15 }}
          className="flex items-center justify-center gap-5 pt-2 pb-4"
        >
          {socials.twitter && (
            <a
              href={socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              style={{
                color: '#3c2415',
                opacity: 0.5,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.5')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          )}
          {socials.instagram && (
            <a
              href={socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              style={{
                color: '#3c2415',
                opacity: 0.5,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.5')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          )}
          {socials.website && (
            <a
              href={socials.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website"
              style={{
                color: '#3c2415',
                opacity: 0.5,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.5')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </a>
          )}
          {socials.email && (
            <a
              href={`mailto:${socials.email}`}
              aria-label="Email"
              style={{
                color: '#3c2415',
                opacity: 0.5,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.5')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 4L12 13 2 4" />
              </svg>
            </a>
          )}
        </motion.div>
      )}
    </div>
  )
}
