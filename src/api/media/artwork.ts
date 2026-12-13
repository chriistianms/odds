import 'server-only'
import type { ArtworkCategory, ArtworkImage, MediaReference } from '@/types'
import { getBestRatedArtwork } from '@/utils'
import { request } from '@/api/request/request'

export async function getMediaBackdrop({ id, mediaType }: MediaReference): Promise<ArtworkImage | undefined> {
  const artworkType: ArtworkCategory = 'backdrops'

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

  return getBestRatedArtwork(data?.[artworkType])
}

export async function getMediaPoster({ id, mediaType }: MediaReference): Promise<ArtworkImage | undefined> {
  const artworkType: ArtworkCategory = 'posters'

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

  return getBestRatedArtwork(data?.[artworkType])
}
