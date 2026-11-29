import Image from 'next/image'
import { getMediaImagesDetails, getMediaDetails, type MediaType } from '@/lib/tmdb/media'

const baseImageUrl = 'https://image.tmdb.org/t/p/original'

type MediaDetailsProps = {
  id: string
  mediaType: MediaType
}

export default async function MediaDetails({ id, mediaType }: MediaDetailsProps) {
  const details = await (await getMediaDetails({ id, mediaType })).json()

  const backdropDetails = await getMediaImagesDetails({ id, imageType: 'backdrops', mediaType })

  const posterDetails = await getMediaImagesDetails({ id, imageType: 'posters', includeTextlessPosters: !backdropDetails, mediaType })
  const fallbackPosterDetails = await getMediaImagesDetails({ id, imageType: 'posters', includeAnyPoster: !posterDetails, mediaType })
  const selectedPosterDetails = posterDetails ?? fallbackPosterDetails

  return (
    <>
      <div className = 'bg-lotion flex flex-col items-center justify-start min-h-[300px] overflow-hidden rounded-4xl shadow-[0_0_10px_10px_var(--color-grey-summit)] w-full'>
        <div className = 'relative w-full'>
          {backdropDetails && (
            <>
              <Image
                alt = {`${details.title ?? details.name} (${(details.release_date ?? details.first_air_date).split('-')[0]})'s backdrop`}
                className = 'h-auto w-full'
                height = {backdropDetails.height}
                loading = 'eager'
                src = {`${baseImageUrl}${backdropDetails.file_path}`}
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
                {(details.release_date ?? details.first_air_date).split('-')[0]}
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
                  alt = {`${details.title ?? details.name} (${(details.release_date ?? details.first_air_date).split('-')[0]})'s poster`}
                  className = 'h-full w-full'
                  height = {selectedPosterDetails.height}
                  loading = 'eager'
                  src = {`${baseImageUrl}${selectedPosterDetails.file_path}`}
                  width = {selectedPosterDetails.width}
                />
              )}
            </div>

            <div className = 'flex flex-col gap-1 items-start justify-start min-w-0'>
              <h2 className = 'font-outfit font-semibold leading-tight text-4xl tracking-wide truncate w-full'>
                {details.title ?? details.name}
              </h2>

              {!backdropDetails && (
                <h3 className = 'uppercase font-semibold text-xl'>
                  {mediaType} &bull; {(details.release_date ?? details.first_air_date).split('-')[0]} &bull; {details.original_language}
                </h3>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
