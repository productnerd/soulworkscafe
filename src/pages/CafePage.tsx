import { useCreatorData } from '@/hooks/useCreatorData'
import { usePreloadSounds } from '@/hooks/useCafeSound'
import CafeBackground from '@/components/cafe/CafeBackground'
import CafeHeader from '@/components/cafe/CafeHeader'
import CafeMenu from '@/components/cafe/CafeMenu'
import CafeCart from '@/components/cafe/CafeCart'
import CafeMascot from '@/components/cafe/CafeMascot'

export default function CafePage() {
  const { creator, slug } = useCreatorData()
  usePreloadSounds()

  if (!creator) {
    return (
      <CafeBackground>
        <div className="flex flex-col items-center justify-center min-h-screen px-4">
          <span className="text-6xl mb-4">🔍</span>
          <h1 className="font-display text-2xl font-bold text-espresso mb-2">
            Cafe not found
          </h1>
          <p className="text-kraft-600 text-center">
            We couldn't find a cafe called "{slug}".
          </p>
        </div>
      </CafeBackground>
    )
  }

  return (
    <CafeBackground>
      <CafeHeader creator={creator} />
      <CafeMenu menu={creator.menu} currency={creator.currency} socials={creator.socials} />
      <CafeCart currency={creator.currency} creatorSlug={creator.slug} />
      {creator.mascot && <CafeMascot mascot={creator.mascot} />}
    </CafeBackground>
  )
}
