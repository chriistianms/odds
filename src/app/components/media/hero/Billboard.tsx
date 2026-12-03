import Image from 'next/image'
import posterPlaceholder from '@/assets/media/placeholder.webp'
import { BillboardProps } from '@/types'
import { getMediaPoster } from '@/api'
import { tmdbBaseImageUrl } from '@/constants'

export default async function Billboard({ details, hasBackdrop, mediaType }: BillboardProps) {
  const id = String(details.id)
  const imageDetails = await getMediaPoster({ id, mediaType })

  const originalTitle = details.original_title ?? details.original_name ?? 'Unknown original title'
  const releaseYear = (details.release_date ?? details.first_air_date)?.slice(0, 4) || 'Unknown year'
  const title = details.title ?? details.name ?? 'Unknown title'

  return (
    <div className = 'flex gap-2 items-start justify-start p-4 w-full z-2'>
        <div className = 'aspect-[2/3] border-3 border-coconut-butter h-45 rounded-md shrink-0'>
          {imageDetails ? (
            <Image
              alt = {`${title} (${releaseYear})'s poster`}
              className = 'h-full rounded-xs w-full'
              height = {imageDetails.height}
              loading = 'eager'
              src = {`${tmdbBaseImageUrl}${imageDetails.file_path}`}
              width = {imageDetails.width}
            />
          ) : (
            <Image
              alt = 'No poster available'
              className = 'h-full rounded-xs w-full'
              src = {posterPlaceholder}
            />
          )}
        </div>

        <div className = {`flex flex-col gap-1 items-start justify-start ${hasBackdrop && 'pt-5'}`}>
          <h2 className = 'font-tiempos-bold leading-tight line-clamp-2 text-2xl text-daisy-white tracking-wide w-full'>
            {title}
          </h2>

          <h3 className = 'font-tiempos-regular leading-tight line-clamp-2 text-dugong text-lg tracking-wide w-full'>
            {originalTitle !== title && originalTitle}
          </h3>
        </div>
      </div>
  )
}
