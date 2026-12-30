import { MediaCertification, MediaReference, MovieCertificationResponse, TvCertificationResponse } from '@/types'
import { request } from '@/api/calls/requests'

const noUsRating: MediaCertification = {
  certification: 'No US rating',
  country: null
}

export async function getMediaCertification({ id, mediaType }: MediaReference): Promise<MediaCertification | null> {
  const res = await request({
    db: 'tmdb',
    endpoint: `${mediaType}/${id}/${mediaType === 'movie' ? 'release_dates' : 'content_ratings'}`
  })

  if (!res.ok) return null

  if (mediaType === 'tv') {
    const data: TvCertificationResponse = await res.json()
    const usRating = data.results.find(({ iso_3166_1, rating }) => iso_3166_1 === 'US' && rating)

    if (usRating) {
      return { certification: usRating.rating, country: usRating.iso_3166_1 }
    }

    const fallbackRating = data.results.find(({ iso_3166_1, rating }) => iso_3166_1 !== 'US' && rating)

    return fallbackRating
      ? { certification: fallbackRating.rating, country: fallbackRating.iso_3166_1 }
      : noUsRating
  }

  const data: MovieCertificationResponse = await res.json()
  const usReleaseDates = data.results.find(({ iso_3166_1 }) => iso_3166_1 === 'US')
  const usCertification = usReleaseDates?.release_dates.find(({ certification }) => certification)?.certification

  if (usCertification) {
    return { certification: usCertification, country: 'US' }
  }

  const fallbackRelease = data.results
    .filter(({ iso_3166_1 }) => iso_3166_1 !== 'US')
    .flatMap(({ iso_3166_1, release_dates }) => {
      const certification = release_dates.find(({ certification }) => certification)?.certification

      return certification ? [{ certification, country: iso_3166_1 }] : []
    })[0]

  return fallbackRelease
    ? { certification: fallbackRelease.certification, country: fallbackRelease.country }
    : noUsRating
}
