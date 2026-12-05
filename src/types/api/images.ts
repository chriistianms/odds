import type { MediaReference } from '@/types'

export type ArtworkCategory = 'backdrops' | 'posters'

export interface ArtworkImage {
  file_path: string
  height: number
  vote_average: number
  vote_count: number
  width: number
}

export interface ArtworkRequest extends MediaReference {
  artworkType: ArtworkCategory
  includeAnyPoster?: boolean
  includeTextlessPosters?: boolean
}
