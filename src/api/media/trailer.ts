import { MediaTrailerLinkResponse } from '@/types'
import { request } from '@/api/calls/requests'

export async function getMediaTrailerLink({ id, mediaType }: { id: string, mediaType: string }): Promise<MediaTrailerLinkResponse> {
  const res = await request({
    db: 'tmdb',
    endpoint: `${mediaType}/${id}/videos`
  })

  const data = await res.json()
  const videos = data.results ?? []
  const youtube = videos.filter((v: { site: string }) => v.site === 'YouTube')

  const match =
    youtube.find((v: { official: boolean, type: string }) => v.type === 'Trailer' && v.official) ??
    youtube.find((v: { type: string }) => v.type === 'Trailer') ??
    youtube.find((v: { type: string }) => v.type === 'Teaser')

  return {
    trailer: match ? `https://www.youtube.com/watch?v=${match.key}` : ''
  }
}
