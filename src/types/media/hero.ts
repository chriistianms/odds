import type { ImageProps } from 'next/image'
import { ArtworkData } from '@/types/api/images'
import { MediaDetails } from '@/types/media/details'
import { MediaDetailsProps } from '@/types/media/feedback'
import { MediaType } from '@/types/media/reference'

export interface BackdropProps {
  backdropDetails: ArtworkData
  details: MediaDetails
  trailerHref: string
}

export interface BillboardProps extends MediaDetailsProps {
  hasBackdrop: boolean
  trailerHref: string
}

export interface EssentialsProps {
  details: MediaDetails
  hasBackdrop: boolean
  mediaType: MediaType
  releaseYear: string
  title: string
  tvShowRuntime: string | null
}

export interface PosterProps {
  alt: string
  hasBackdrop: boolean
  imageDetails: ArtworkData
  src: ImageProps['src']
  trailerHref: string
}
