import 'server-only'
import type { ArtworkData, ArtworkType, MediaReference } from '@/types'
import { getHighestRatedArtwork } from '@/utils/barrel/server'
import { request } from '@/api/calls/request'

export async function getMediaBackdrop({ id, mediaType }: MediaReference): Promise<ArtworkData | undefined> {
  const artworkType: ArtworkType = 'backdrops'

  const res = await request({
    endpoint: `${mediaType}/${id}/images`,
    params: { include_image_language: 'en,null' }
  })

  let data = await res.json()

  if (!data?.[artworkType]?.[0]) {
    const anyLanguage = await request({
      endpoint: `${mediaType}/${id}/images`
    })

    data = await anyLanguage.json()
  }

  return getHighestRatedArtwork(data?.[artworkType])
}

export async function getMediaPoster({ id, mediaType }: MediaReference): Promise<ArtworkData | undefined> {
  const artworkType: ArtworkType = 'posters'

  const res = await request({
    endpoint: `${mediaType}/${id}/images`,
    params: { include_image_language: 'en' }
  })

  let data = await res.json()

  if (!data?.[artworkType]?.[0]) {
    const alternative = await request({
      endpoint: `${mediaType}/${id}/images`,
      params: { include_image_language: 'en,null' }
    })

    data = await alternative.json()
  }

  if (!data?.[artworkType]?.[0]) {
    const anyLanguage = await request({
      endpoint: `${mediaType}/${id}/images`
    })

    data = await anyLanguage.json()
  }

  return getHighestRatedArtwork(data?.[artworkType])
}
