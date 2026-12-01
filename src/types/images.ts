import type { MediaReference } from '@/types'

export type ArtworkCategory = 'backdrops' | 'logos' | 'posters'

export interface ArtworkImage {
  aspect_ratio: number
  file_path: string
  height: number
  iso_639_1: string | null
  vote_average: number
  vote_count: number
  width: number
}

export interface ArtworkRequest extends MediaReference {
  artworkType: ArtworkCategory
  includeAnyPoster?: boolean
  includeTextlessPosters?: boolean
}
