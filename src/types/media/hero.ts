import { ArtworkImage, MediaDetails, MediaDetailsProps } from '@/types'

export interface BackdropProps {
  backdropDetails: ArtworkImage
  details: MediaDetails
}

export interface BillboardProps extends MediaDetailsProps {
  hasBackdrop: boolean
}
