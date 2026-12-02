import Image from 'next/image'
import type { MediaDetailsProps } from '@/types'
import { getMediaArtwork, getMediaDetails } from '@/api'
import { tmdbBaseImageUrl } from '@/constants'

export default async function Details({ id, mediaType }: MediaDetailsProps) {
  const details = await getMediaDetails({ id, mediaType })
  if (!details) return null
  const releaseYear = (details.release_date ?? details.first_air_date)?.slice(0, 4) || 'Unknown year'

  const backdropDetails = await getMediaArtwork({ artworkType: 'backdrops', id, mediaType })

  const posterDetails = await getMediaArtwork({ artworkType: 'posters', id, includeTextlessPosters: !backdropDetails, mediaType })
  const fallbackPosterDetails = await getMediaArtwork({ artworkType: 'posters', id, includeAnyPoster: !posterDetails, mediaType })
  const selectedPosterDetails = posterDetails ?? fallbackPosterDetails

  return (
    <>
      <div className = 'flex flex-col items-center justify-start w-full'>
        <div className = 'relative w-full'>
          {backdropDetails && (
            <>
              <Image
                alt = {`${details.title ?? details.name} (${releaseYear})'s backdrop`}
                className = 'h-auto w-full'
                height = {backdropDetails.height}
                loading = 'eager'
                src = {`${tmdbBaseImageUrl}${backdropDetails.file_path}`}
                width = {backdropDetails.width}
              />

              <div
                aria-hidden = 'true'
                className = 'absolute bg-linear-to-b bottom-0 from-transparent h-60 inset-x-0 pointer-events-none to-dreamless-sleep via-dreamless-sleep/55'
              />
            </>
          )}

          {backdropDetails && (
            <div className = 'absolute flex gap-1 items-center justify-start left-4 top-4'>
              <div className = 'flex font-bold items-center justify-center px-2 py-1 rounded-2xl text-xs tracking-wide uppercase bg-dire-wolf text-classic-light-buff'>
                {mediaType}
              </div>

              <div className = 'flex font-bold items-center justify-center px-2 py-1 rounded-2xl text-xs tracking-wide uppercase bg-dire-wolf text-classic-light-buff'>
                {releaseYear}
              </div>

              <div className = 'flex font-bold items-center justify-center px-2 py-1 rounded-2xl text-xs tracking-wide uppercase bg-dire-wolf text-classic-light-buff'>
                {details.original_language}
              </div>
            </div>
          )}

          <div className = {`${backdropDetails && '-bottom-38 absolute'} flex gap-2 ${backdropDetails ? 'items-end' : 'items-start'} justify-start ${!backdropDetails && 'pt-3'} px-4 w-full`}>
            <div className = 'aspect-[2/3] h-45 rounded-md shrink-0 border-3 border-coconut-butter'>
              {selectedPosterDetails && (
                <Image
                  alt = {`${details.title ?? details.name} (${releaseYear})'s poster`}
                  className = 'h-full rounded-xs w-full'
                  height = {selectedPosterDetails.height}
                  loading = 'eager'
                  src = {`${tmdbBaseImageUrl}${selectedPosterDetails.file_path}`}
                  width = {selectedPosterDetails.width}
                />
              )}
            </div>

            <div className = 'flex flex-col gap-1 items-start justify-start min-w-0 text-daisy-white'>
              <h2 className = 'font-semibold leading-tight text-4xl tracking-wide truncate w-full'>
                {details.title ?? details.name}
              </h2>

              {!backdropDetails && (
                <h3 className = 'font-semibold text-xl uppercase'>
                  {mediaType} &bull; {releaseYear} &bull; {details.original_language}
                </h3>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
