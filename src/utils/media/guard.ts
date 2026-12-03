import type { MediaType } from '@/types'

export function isMediaType(value: string): value is MediaType {
  return value === 'movie' || value === 'tv'
}
