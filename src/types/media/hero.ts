import type { ImageProps } from 'next/image'
import { ArtworkImage, MediaDetails, MediaDetailsProps } from '@/types'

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
  releaseYear: string
  title: string
}

export interface PosterProps {
  alt: string
  imageDetails: ArtworkImage
  src: ImageProps['src']
}
