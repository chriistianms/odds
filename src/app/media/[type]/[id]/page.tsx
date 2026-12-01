import { Details, Missing, Unsupported } from '@/app/components/server'
import type { Metadata } from 'next'
import type { MediaRouteProps } from '@/types'
import { Suspense } from 'react'
import { getMediaDetails } from '@/api'
import { isMediaType } from '@/utils'

export async function generateMetadata({ params }: MediaRouteProps): Promise<Metadata> {
  const { id, type } = await params

  if (!isMediaType(type)) return { title: 'Invalid media type' }

  const res = await getMediaDetails({ id, mediaType: type })

  if (!res) return { title: 'Media not found' }

  const title = res.title ?? res.name ?? 'Media'
  const year = (res.release_date ?? res.first_air_date)?.slice(0, 4)

  return { title: year ? `${title} (${year})` : title }
}

async function MediaScreen({ params }: MediaRouteProps) {
  const { id, type } = await params

  if (!isMediaType(type)) return <Unsupported mediaType = {type} />

  if (!await getMediaDetails({ id, mediaType: type })) return <Missing id = {id} />

  return <Details id = {id} mediaType = {type} />
}

export default function MediaRoute({ params }: MediaRouteProps) {
  return (
    <Suspense fallback = {<p>loading details...</p>}>
      <MediaScreen params = {params} />
    </Suspense>
  )
}
