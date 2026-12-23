import Renderer from '@/app/components/media/Renderer'
import UnsupportedUrl from '@/app/components/media/UnsupportedUrl'
import type { MediaRouteProps } from '@/types'
import { getMediaDetails } from '@/api'
import { isMediaType } from '@/utils/barrel/server'

export default async function Resolver({ params }: MediaRouteProps) {
  const { id, type } = await params

  if (!isMediaType(type)) return <UnsupportedUrl errorType = 'type' invalidParam = {type} />

  const details = await getMediaDetails({ id, mediaType: type })

  if (!details) return <UnsupportedUrl errorType = 'id' invalidParam = {id} />

  return <Renderer details = {details} mediaType = {type} />
}
