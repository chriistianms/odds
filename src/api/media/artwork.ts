import 'server-only'
import type { ArtworkImage, ArtworkRequest, MediaReference } from '@/types'
import { request } from '@/api/controls'

export async function getMediaArtwork({ artworkType, id, includeAnyPoster = false, includeTextlessPosters = false, mediaType }: ArtworkRequest): Promise<ArtworkImage | undefined> {
  const res = await request({
    endpoint: `${mediaType}/${id}/images`,
    params: { include_image_language: (artworkType === 'backdrops') || includeTextlessPosters ? 'en,null' : 'en' }
  })

  const data = await res.json()

  if (includeAnyPoster) {
    const alternativePosters = await getAlternateArtwork({ id, mediaType })

    return alternativePosters?.posters?.[0]
  }

  return data?.[artworkType]?.[0]
}

async function getAlternateArtwork({ id, mediaType }: MediaReference): Promise<{ posters?: ArtworkImage[] } | undefined> {
  const res = await request({
    endpoint: `${mediaType}/${id}/images`
  })

  return res.json()
}
