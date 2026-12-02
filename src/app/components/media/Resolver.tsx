import type { MediaRouteProps } from '@/types'
import { Details, Missing, Unsupported } from '@/app/components/server'
import { getMediaDetails } from '@/api'
import { isMediaType } from '@/utils/server'

export default async function Resolver({ params }: MediaRouteProps) {
  const { id, type } = await params

  if (!isMediaType(type)) return <Unsupported mediaType = {type} />

  const details = await getMediaDetails({ id, mediaType: type })
  if (!details) return <Missing id = {id} />

  return <Details details = {details} mediaType = {type} />
}
