import 'server-only'

import type { MediaSelection, MediaType } from '@/types'
import { discoverMedia } from '@/api'

export async function pickRandomMedia(selection: MediaSelection): Promise<{
  id: number
  mediaType: MediaType
}> {
  const mediaType =
    selection === 'all'
      ? Math.random() < 0.5
        ? 'movie'
        : 'tv'
      : selection

  const page = Math.floor(Math.random() * 500) + 1
  const discovery = await discoverMedia({ mediaType, page })
  const candidate =
    discovery.results[Math.floor(Math.random() * discovery.results.length)]

  if (!candidate) {
    throw new Error(`No ${mediaType} results found on page ${page}.`)
  }

  return { id: candidate.id, mediaType }
}
