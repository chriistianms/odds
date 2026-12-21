import type { MediaDetails } from '@/types/media/details'
import { MediaType } from '@/types/media/reference'

export interface MediaDetailsProps {
  details: MediaDetails
  mediaType: MediaType
}
