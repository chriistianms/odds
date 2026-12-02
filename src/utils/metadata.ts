import type { MediaRouteProps } from '@/types'
import type { Metadata } from 'next'
import { getMediaDetails } from '@/api'
import { isMediaType } from '@/utils/server/controls'

export async function generateMetadata({ params }: MediaRouteProps): Promise<Metadata> {
  const { id, type } = await params

  if (!isMediaType(type)) return { title: 'Invalid media type' }

  const res = await getMediaDetails({ id, mediaType: type })

  if (!res) return { title: 'Media not found' }

  const title = res.title ?? res.name ?? 'Media'
  const year = (res.release_date ?? res.first_air_date)?.slice(0, 4)

  return { title: year ? `${title} (${year})` : title }
}
