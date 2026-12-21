import type { MediaReference } from '@/types/media/reference'

export type ArtworkType = 'backdrops' | 'posters'

export interface ArtworkData {
  file_path: string
  height: number
  vote_average: number
  vote_count: number
  width: number
}

export interface ArtworkRequest extends MediaReference {
  artworkType: ArtworkType
  includeAnyPoster?: boolean
  includeTextlessPosters?: boolean
}
