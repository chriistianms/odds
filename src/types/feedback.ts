import type { MediaReference } from '@/types'

export type MediaDetailsProps = MediaReference

export interface MissingMediaProps {
  id: string
}

export interface UnsupportedMediaProps {
  mediaType: string
}
