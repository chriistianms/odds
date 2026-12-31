import { MediaDetails, MediaType } from '@/types'
import { getMediaRatingPagesUrls, getMediaRatings } from '@/api'
import { imdbPublicBaseUrl, letterboxdPublicBaseUrl, mdblistCompleteSearchUrlParams, mdblistPublicBaseUrl, metacriticPublicBaseUrl, rogerEbertPublicBaseUrl, rottenTomatoesPublicBaseUrl, tmdbPublicBaseUrl } from '@/constants/barrel/client'
import {
  imdbNull,
  imdbValid,
  letterboxdNull,
  letterboxdValid,
  mdblistNull,
  mdblistValid,
  metacriticCriticsNull,
  metacriticCriticsValid,
  metacriticMustSee,
  metacriticMustWatch,
  metacriticUsersNull,
  metacriticUsersValid,
  rogerEbertNull,
  rogerEbertValid,
  rottenTomatoesCertified,
  rottenTomatoesCriticsNull,
  rottenTomatoesFresh,
  rottenTomatoesNegative,
  rottenTomatoesPositive,
  rottenTomatoesRotten,
  rottenTomatoesUsersNull,
  rottenTomatoesVerified,
  tmdbNull,
  tmdbValid
} from '@/assets'

export async function sortRatings(details: MediaDetails, mediaType: MediaType) {
  const appropiateReeldbMediaType = mediaType === 'movie' ? 'movie' : 'series'

  const hrefValues = await getMediaRatingPagesUrls(String(details.id), appropiateReeldbMediaType)
  const ratingValues = await getMediaRatings(String(details.id), appropiateReeldbMediaType)

  const mediaTitle = details.title ?? details.name
  const encodedTitle = toSearchQuery(mediaTitle)

  const imdbMediaType = mediaType === 'movie' ? 'feature' : 'tv_series'
  const imdbFallbackUrl = `${imdbPublicBaseUrl}/search/title/?title=${encodedTitle}&title_type=${imdbMediaType}`

  const letterboxdFallbackUrl = `${letterboxdPublicBaseUrl}/search/films/${encodedTitle}`

  const mdblistMediaTpe = mediaType === 'movie' ? 'movie' : 'show'
  const mdblistFallbackUrl = `${mdblistPublicBaseUrl}/${mdblistMediaTpe}s/?q_title=${encodedTitle}${mdblistCompleteSearchUrlParams}`

  const metacriticHref = mediaType === 'movie' ? hrefValues.links?.metacritic : hrefValues.links?.metacritic?.replace('https://www.metacritic.com/movie', 'https://www.metacritic.com/tv')
  const metacriticFallbackUrl = `${metacriticPublicBaseUrl}/search/${encodedTitle}/?category=${mediaType === 'movie' ? '2' : '1'}`

  const rogerEbertHref = `${rogerEbertPublicBaseUrl}/search?q=${encodedTitle}`

  const rottenTomatoesFallbackUrl = `${rottenTomatoesPublicBaseUrl}/search?search=${encodedTitle}`

  const releaseDate = details.release_date ? new Date(details.release_date) : null
  const isPostVerifiedLaunch = releaseDate !== null && !Number.isNaN(releaseDate.getTime()) && releaseDate >= new Date('2019-05-01')

  const audienceRating = ratingValues.tomatoes_audience?.rating
  const audienceVotes = ratingValues.tomatoes_audience?.votes ?? 0

  const isLikelyWideRelease = (details.popularity ?? 0) >= 20 || (details.vote_count ?? 0) >= 500
  const minVerifiedVotes = isLikelyWideRelease ? 500 : 250

  const isVerifiedHot = ratingValues.tomatoes_audience?.verified_hot ?? (mediaType === 'movie' && isPostVerifiedLaunch && typeof audienceRating === 'number' && audienceRating >= 90 && audienceVotes >= minVerifiedVotes)

  const sortedRatings = [
      {
        alt: 'IMDb\'s',
        base: '10',
        href: hrefValues.links?.imdb ?? imdbFallbackUrl,
        key: 'imdb',
        nullAsset: imdbNull,
        rating: ratingValues.imdb?.rating,
        validAsset: imdbValid,
        votes: votesConverter(ratingValues.imdb?.votes)
      },
      {
        alt: 'Letterboxd\'s',
        base: '5',
        href: hrefValues.links?.letterboxd ?? letterboxdFallbackUrl,
        key: 'letterboxd',
        nullAsset: letterboxdNull,
        rating: ratingValues.letterboxd?.rating,
        validAsset: letterboxdValid,
        votes: votesConverter(ratingValues.letterboxd?.votes)
      },
      {
        alt: 'MDBList\'s',
        base: '%',
        href: hrefValues.ids?.mdblist ? `${mdblistPublicBaseUrl}/${mdblistMediaTpe}/${hrefValues.ids.mdblist}` : mdblistFallbackUrl,
        key: 'mdblist',
        nullAsset: mdblistNull,
        rating: ratingValues.mdblist?.rating,
        validAsset: mdblistValid,
        votes: votesConverter(ratingValues.mdblist?.votes)
      },
      {
        alt: 'Metacritic Critics\'',
        base: '100',
        href: metacriticHref ?? metacriticFallbackUrl,
        key: 'metacriticCritics',
        mustSee: metacriticMustSee,
        mustWatch: metacriticMustWatch,
        nullAsset: metacriticCriticsNull,
        rating: ratingValues.metacritic?.rating,
        validAsset: metacriticCriticsValid,
        votes: votesConverter(ratingValues.metacritic?.votes)
      },
      {
        alt: 'Metacritic Users\'',
        base: '10',
        href: metacriticHref ?? metacriticFallbackUrl,
        key: 'metacriticUsers',
        nullAsset: metacriticUsersNull,
        rating: ratingValues.metacritic_user?.rating,
        validAsset: metacriticUsersValid,
        votes: votesConverter(ratingValues.metacritic_user?.votes)
      },
      {
        alt: 'Roger Ebert\'s',
        base: '4',
        href: rogerEbertHref,
        key: 'rogerEbert',
        nullAsset: rogerEbertNull,
        rating: ratingValues.roger_ebert?.rating,
        validAsset: rogerEbertValid,
        votes: votesConverter(ratingValues.roger_ebert?.votes)
      },
      {
        alt: 'Rotten Tomatoes Critics\'',
        base: '%',
        certified: rottenTomatoesCertified,
        certifiedFresh: ratingValues.tomatoes?.certified_fresh,
        fresh: rottenTomatoesFresh,
        href: hrefValues.links?.rottentomatoes ?? rottenTomatoesFallbackUrl,
        key: 'rottenTomatoesCritics',
        nullAsset: rottenTomatoesCriticsNull,
        rating: ratingValues.tomatoes?.rating,
        rotten: rottenTomatoesRotten,
        votes: votesConverter(ratingValues.tomatoes?.votes)
      },
      {
        alt: 'Rotten Tomatoes Users\'',
        base: '%',
        href: hrefValues.links?.rottentomatoes ?? rottenTomatoesFallbackUrl,
        key: 'rottenTomatoesUsers',
        negative: rottenTomatoesNegative,
        nullAsset: rottenTomatoesUsersNull,
        positive: rottenTomatoesPositive,
        rating: audienceRating,
        verified: rottenTomatoesVerified,
        verifiedHot: isVerifiedHot,
        votes: votesConverter(audienceVotes)
      },
      {
        alt: 'TMDB\'s',
        base: '%',
        href: `${tmdbPublicBaseUrl}/${mediaType}/${details.id}`,
        key: 'tmdb',
        nullAsset: tmdbNull,
        rating: ratingValues.tmdb?.rating,
        validAsset: tmdbValid,
        votes: votesConverter(ratingValues.tmdb?.votes)
      }
    ]

  return sortedRatings
}

function toSearchQuery(title: string): string {
  return encodeURIComponent(title).replace(
    /[!'()*]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`
  )
}

function votesConverter(votes: number | null | undefined): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 1,
    notation: 'compact'
  }).format(votes ?? 0)
}
