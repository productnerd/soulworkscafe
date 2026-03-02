import { useState, useEffect } from 'react'
import type { CafeCreator } from '@/types/cafe'

export function useWidgetCreator(slug: string, baseUrl: string) {
  const [creator, setCreator] = useState<CafeCreator | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) {
      setError('No creator specified')
      setLoading(false)
      return
    }

    let cancelled = false

    fetch(`${baseUrl}/api/creators/${slug}.json`)
      .then(res => {
        if (!res.ok) throw new Error(`Creator "${slug}" not found`)
        return res.json()
      })
      .then((data: CafeCreator) => {
        if (!cancelled) {
          setCreator({ ...data, slug })
          setLoading(false)
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  }, [slug, baseUrl])

  return { creator, loading, error }
}
