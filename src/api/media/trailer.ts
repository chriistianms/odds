import { MediaTrailerLinkResponse } from '@/types'
import { request } from '@/api/calls/requests'

export async function getMediaTrailerLink({ id, mediaType }: { id: string, mediaType: string }): Promise<MediaTrailerLinkResponse> {
  const res = await request({
    db: 'reeldb',
    endpoint: 'v1/title',
    params: { tmdb: id, type: mediaType }
  })

  return res.json()
} 
