import 'server-only'
import type { DiscoveryParameters, DiscoveryResponse, MediaDetails, MediaReference } from '@/types'
import { request } from '@/api/calls/request'

export async function discoverMedia({ mediaType, page }: DiscoveryParameters): Promise<DiscoveryResponse> {
  const res = await request({
    endpoint: `discover/${mediaType}`,
    params: { page, include_adult: true }
  })

  return res.json()
}

export async function getMediaDetails({ id, mediaType }: MediaReference): Promise<MediaDetails | null> {
  const res = await request({
    endpoint: `${mediaType}/${id}`
  })

  if (res.status === 404) return null

  return res.json()
}
