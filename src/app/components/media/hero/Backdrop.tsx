import Image from 'next/image'
import { MediaDetailsProps } from '@/types'
import { getMediaBackdrop } from '@/api'
import { tmdbBaseImageUrl } from '@/constants'

export default async function Backdrop({ details, mediaType }: MediaDetailsProps) {
  const id = String(details.id)
  const imageDetails = await getMediaBackdrop({ id, mediaType })
  if (!imageDetails) return null

  const releaseYear = (details.release_date ?? details.first_air_date)?.slice(0, 4) || 'Unknown year'
  const title = details.title ?? details.name ?? 'Unknown title'

  return (
    <div className = '-mb-7 relative w-full'>
      <Image
        alt = {`${title} (${releaseYear})'s backdrop`}
        className = 'h-auto w-full'
        height = {imageDetails.height}
        loading = 'eager'
        src = {`${tmdbBaseImageUrl}${imageDetails.file_path}`}
        width = {imageDetails.width}
      />

      <div
        aria-hidden = 'true'
        className = 'absolute bg-linear-to-b bottom-0 from-transparent h-60 inset-x-0 pointer-events-none to-dreamless-sleep via-dreamless-sleep/55'
      />
    </div>
  )
}
