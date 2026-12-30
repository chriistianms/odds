import type { ArtworkData, ArtworkType, MediaReference } from '@/types'
import { request } from '@/api/calls/requests'

export async function getMediaBackdrop({ id, mediaType }: MediaReference): Promise<ArtworkData | undefined> {
  const artworkType: ArtworkType = 'backdrops'

  const res = await request({
    db: 'tmdb',
    endpoint: `${mediaType}/${id}/images`,
    params: { include_image_language: 'null' }
  })

  let data = await res.json()

  if (!data?.[artworkType]?.[0]) {
    const alternative = await request ({
      db: 'tmdb',
      endpoint: `${mediaType}/${id}/images`,
      params: { include_image_language: 'en' }
    })

    data = await alternative.json()
  }

  if (!data?.[artworkType]?.[0]) {
    const anyLanguage = await request({
      db: 'tmdb',
      endpoint: `${mediaType}/${id}/images`
    })

    data = await anyLanguage.json()
  }

  return data[artworkType][0]
}

export async function getMediaPoster({ id, mediaType }: MediaReference): Promise<ArtworkData | undefined> {
  const artworkType: ArtworkType = 'posters'

  const res = await request({
    db: 'tmdb',
    endpoint: `${mediaType}/${id}/images`,
    params: { include_image_language: 'en' }
  })

  let data = await res.json()

  if (!data?.[artworkType]?.[0]) {
    const alternative = await request({
      db: 'tmdb',
      endpoint: `${mediaType}/${id}/images`,
      params: { include_image_language: 'en,null' }
    })

    data = await alternative.json()
  }

  if (!data?.[artworkType]?.[0]) {
    const anyLanguage = await request({
      db: 'tmdb',
      endpoint: `${mediaType}/${id}/images`
    })

    data = await anyLanguage.json()
  }

  return data[artworkType][0]
}
