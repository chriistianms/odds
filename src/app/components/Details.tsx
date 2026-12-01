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
      <div className = 'bg-lotion flex flex-col items-center justify-start min-h-[300px] overflow-hidden rounded-4xl shadow-[0_0_10px_10px_var(--color-grey-summit)] w-full'>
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
                className = 'absolute bg-linear-to-b bottom-0 from-transparent h-40 inset-x-0 pointer-events-none to-lotion via-lotion/55'
              />
            </>
          )}

          {backdropDetails && (
            <div className = 'absolute flex gap-1 items-center justify-start left-3 top-3'>
              <div className = 'bg-lotion border-2 border-song-of-summer flex font-bold font-outfit items-center justify-center px-2 py-1 rounded-2xl text-xs tracking-wide uppercase'>
                {mediaType}
              </div>

              <div className = 'bg-lotion border-2 border-song-of-summer flex font-bold font-outfit items-center justify-center px-2 py-1 rounded-2xl text-xs tracking-wide uppercase'>
                {releaseYear}
              </div>

              <div className = 'bg-lotion border-2 border-song-of-summer flex font-bold font-outfit items-center justify-center px-2 py-1 rounded-2xl text-xs tracking-wide uppercase'>
                {details.original_language}
              </div>
            </div>
          )}

          <div className = {`${backdropDetails && '-bottom-15 absolute'} flex gap-2 ${backdropDetails ? 'items-end' : 'items-start'} justify-start ${!backdropDetails && 'pt-3'} px-3 w-full`}>
            <div className = 'bg-lotion border-2 border-industrial-black h-[140px] rounded-sm shrink-0 w-[91px]'>
              {selectedPosterDetails && (
                <Image
                  alt = {`${details.title ?? details.name} (${releaseYear})'s poster`}
                  className = 'h-full w-full'
                  height = {selectedPosterDetails.height}
                  loading = 'eager'
                  src = {`${tmdbBaseImageUrl}${selectedPosterDetails.file_path}`}
                  width = {selectedPosterDetails.width}
                />
              )}
            </div>

            <div className = 'flex flex-col gap-1 items-start justify-start min-w-0'>
              <h2 className = 'font-outfit font-semibold leading-tight text-4xl tracking-wide truncate w-full'>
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
