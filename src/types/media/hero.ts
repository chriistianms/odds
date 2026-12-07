import type { ImageProps } from 'next/image'
import { ArtworkImage, MediaDetails, MediaDetailsProps, MediaType } from '@/types'

export interface BackdropProps {
  backdropDetails: ArtworkImage
  details: MediaDetails
}

export interface BillboardProps extends MediaDetailsProps {
  hasBackdrop: boolean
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
  imageDetails: ArtworkImage
  src: ImageProps['src']
}
