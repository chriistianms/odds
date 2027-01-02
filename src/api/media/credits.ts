import { request } from '@/api/calls/requests'
import { CastAndCrewResponse, MediaReference } from '@/types'

export async function getMediaCastAndCrew({ id, mediaType }: MediaReference): Promise<CastAndCrewResponse> {
  const appropiateEndpoint = mediaType === 'movie' ? 'credits' : 'aggregate_credits'

  const res = await request({
    db: 'tmdb',
    endpoint: `${mediaType}/${id}/${appropiateEndpoint}`
  })

  return res.json()
}
