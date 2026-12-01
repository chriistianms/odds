import type { MediaType } from '@/types'

export interface MediaChoice {
  id: 'all' | 'movies' | 'tv'
  label: 'All' | 'Movies' | 'TV Shows'
  value: MediaSelection
}

export type MediaSelection = 'all' | MediaType
