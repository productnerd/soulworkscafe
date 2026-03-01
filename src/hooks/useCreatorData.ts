import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { getCreatorBySlug } from '@/data/creators'
import type { CafeCreator } from '@/types/cafe'

export function useCreatorData(): { creator: CafeCreator | null; slug: string } {
  const { creatorSlug = '' } = useParams<{ creatorSlug: string }>()
  const creator = useMemo(() => getCreatorBySlug(creatorSlug), [creatorSlug])
  return { creator, slug: creatorSlug }
}
