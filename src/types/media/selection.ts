import type { MediaType } from '@/types/media/reference'

export type MediaSelection = 'all' | MediaType

export interface MediaChoice {
  id: 'all' | 'movies' | 'tv'
  label: 'All' | 'Movies' | 'TV Shows'
  value: MediaSelection
}
