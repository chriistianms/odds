import { request } from '@/api/calls/requests'
import type { MediaRatingsResponse } from '@/types'
import { MediaIdsResponse } from '@/types'

export async function getMediaRatingPagesUrls(id: string, mediaType: string): Promise<MediaIdsResponse> {
  const res = await request({
    db: 'reeldb',
    endpoint: 'v1/title',
    params: { tmdb: id, type: mediaType }
  })

  return res.json()
}

export async function getMediaRatings(id: string, mediaType: string): Promise<MediaRatingsResponse> {
  const res = await request({
    db: 'reeldb',
    endpoint: `v1/title/${id}/ratings`,
    params: { type: mediaType }
  })

  return res.json()
}
