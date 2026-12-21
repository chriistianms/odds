import Missing from '@/app/components/media/Missing'
import Renderer from '@/app/components/media/Renderer'
import Unsupported from '@/app/components/media/Unsupported'
import type { MediaRouteProps } from '@/types'
import { getMediaDetails } from '@/api'
import { isMediaType } from '@/utils/barrel/server'

export default async function Resolver({ params }: MediaRouteProps) {
  const { id, type } = await params

  if (!isMediaType(type)) return <Unsupported mediaType = {type} />

  const details = await getMediaDetails({ id, mediaType: type })

  if (!details) return <Missing id = {id} />

  return <Renderer details = {details} mediaType = {type} />
}
