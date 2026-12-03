import type { MediaReference } from '@/types'

export type ArtworkCategory = 'backdrops' | 'logos' | 'posters'

export interface ArtworkImage {
  file_path: string
  height: number
  width: number
}

export interface ArtworkRequest extends MediaReference {
  artworkType: ArtworkCategory
  includeAnyPoster?: boolean
  includeTextlessPosters?: boolean
}
