import type { MediaDetails, MediaType } from '@/types'

export interface MediaDetailsProps {
  details: MediaDetails
  mediaType: MediaType
}

export interface MissingMediaProps {
  id: string
}

export interface UnsupportedMediaProps {
  mediaType: string
}
