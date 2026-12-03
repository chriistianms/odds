import type { MediaRouteProps } from '@/types'
import { Missing, Renderer, Unsupported } from '@/app/components/server'
import { getMediaDetails } from '@/api'
import { isMediaType } from '@/utils'

export default async function Resolver({ params }: MediaRouteProps) {
  const { id, type } = await params

  if (!isMediaType(type)) return <Unsupported mediaType = {type} />

  const details = await getMediaDetails({ id, mediaType: type })
  if (!details) return <Missing id = {id} />

  return <Renderer details = {details} mediaType = {type} />
}
