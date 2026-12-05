import posterPlaceholder from '@/assets/media/placeholder.webp'
import { BillboardProps } from '@/types'
import { Essentials, Poster } from '@/app/components/client'
import { getMediaPoster } from '@/api'
import { tmdbBaseImageUrl } from '@/constants'

export default async function Billboard({ details, hasBackdrop, mediaType }: BillboardProps) {
  const mediaid = String(details.id)
  const imageDetails = await getMediaPoster({ id: mediaid, mediaType })

  const title = details.title ?? details.name ?? 'Unknown title'
  const releaseYear = (details.release_date ?? details.first_air_date)?.slice(0, 4) || 'Unknown year'

  const alt = imageDetails ? `${title} (${releaseYear})'s poster` : 'No poster available'
  const src = imageDetails ? `${tmdbBaseImageUrl}${imageDetails.file_path}` : posterPlaceholder

  return (
    <div className = 'flex gap-2 items-start justify-start p-4 w-full z-2'>
      <Poster alt = {alt} imageDetails = {imageDetails!} src = {src} />

      <Essentials
        details = {details}
        hasBackdrop = {hasBackdrop}
        mediaType = {mediaType}
        releaseYear = {releaseYear}
        title = {title}
      />
    </div>
  )
}
