import type { CafeCreator } from '@/types/cafe'

const creatorModules = import.meta.glob<CafeCreator>('./*.json', { eager: true, import: 'default' })

const creators = new Map<string, CafeCreator>()
for (const [path, creator] of Object.entries(creatorModules)) {
  // Extract slug from filename: ./demo-creator.json -> demo-creator
  const slug = path.replace('./', '').replace('.json', '')
  creators.set(slug, { ...creator, slug })
}

export function getCreatorBySlug(slug: string): CafeCreator | null {
  return creators.get(slug) ?? null
}

export function getAllCreatorSlugs(): string[] {
  return Array.from(creators.keys())
}
