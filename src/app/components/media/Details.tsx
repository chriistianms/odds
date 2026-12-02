import posterPlaceholder from '@/assets/media/placeholder.webp'
import Image from 'next/image'
import type { MediaDetailsProps } from '@/types'
import { getMediaArtwork, getMediaDetails } from '@/api'
import { tmdbBaseImageUrl } from '@/constants'

export default async function Details({ id, mediaType }: MediaDetailsProps) {
  const details = await getMediaDetails({ id, mediaType })
  if (!details) return null

  const releaseYear = (details.release_date ?? details.first_air_date)?.slice(0, 4) || 'Unknown year'
  const title = details.title ?? details.name
  const originalTitle = details.original_title ?? details.original_name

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
                alt = {`${title} (${releaseYear})'s backdrop`}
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
              <div className = 'bg-dire-wolf flex font-bold items-center justify-center px-2 py-1 rounded-2xl text-classic-light-buff text-xs tracking-wide uppercase'>
                {mediaType}
              </div>

              <div className = 'bg-dire-wolf flex font-bold items-center justify-center px-2 py-1 rounded-2xl text-classic-light-buff text-xs tracking-wide uppercase'>
                {releaseYear}
              </div>

              <div className = 'bg-dire-wolf flex font-bold items-center justify-center px-2 py-1 rounded-2xl text-classic-light-buff text-xs tracking-wide uppercase'>
                {details.original_language}
              </div>
            </div>
          )}

          <div className = {`${backdropDetails && '-bottom-38 absolute'} flex gap-2 items-start justify-start ${!backdropDetails && 'pt-3'} px-4 w-full`}>
            <div className = 'aspect-[2/3] border-3 border-coconut-butter h-45 rounded-md shrink-0'>
              {selectedPosterDetails ? (
                <Image
                  alt = {`${title} (${releaseYear})'s poster`}
                  className = 'h-full rounded-xs w-full'
                  height = {selectedPosterDetails.height}
                  loading = 'eager'
                  src = {`${tmdbBaseImageUrl}${selectedPosterDetails.file_path}`}
                  width = {selectedPosterDetails.width}
                />
              ) : (
                <Image
                  alt = 'No poster available'
                  className = 'h-full rounded-xs w-full'
                  src = {posterPlaceholder}
                />
              )}
            </div>

            <div className = {`flex flex-col gap-1 items-start justify-start ${backdropDetails && 'pt-5'}`}>
              <h2 className = 'font-tiempos-bold leading-tight line-clamp-2 text-2xl text-daisy-white tracking-wide w-full'>
                {title}
              </h2>

              <h3 className = 'font-tiempos-regular leading-tight line-clamp-2 text-lg text-dugong tracking-wide w-full'>
                {originalTitle !== title && originalTitle}
              </h3>

              {!backdropDetails && (
                <h4 className = 'text-quest-grey text-md uppercase'>
                  {mediaType} &bull; {releaseYear} &bull; {details.original_language}
                </h4>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
