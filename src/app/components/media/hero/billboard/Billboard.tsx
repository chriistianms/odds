import Essentials from '@/app/components/media/hero/billboard/Essentials'
import Poster from '@/app/components/media/hero/billboard/Poster'
import { BillboardProps } from '@/types'
import { Suspense } from 'react'
import { getMediaPoster, getTvShowRuntime } from '@/api'
import { posterPlaceholder } from '@/assets'
import { runtimeConverter } from '@/utils/barrel/server'
import { tmdbBaseImageUrl } from '@/constants/barrel/client'

export default async function Billboard({ details, hasBackdrop, mediaType, trailerHref }: BillboardProps) {
  const mediaId = String(details.id)

  const imageDetails = await getMediaPoster({ id: mediaId, mediaType })

  const runtime = mediaType === 'movie' ? runtimeConverter(details.runtime) : await getTvShowRuntime(mediaId)

  const title = details.title ?? details.name ?? 'Unknown title'
  const releaseYear = (details.release_date ?? details.first_air_date)?.slice(0, 4) || 'Unknown year'

  const alt = imageDetails ? `${title} (${releaseYear})'s poster` : 'No poster available'
  const src = imageDetails ? `${tmdbBaseImageUrl}${imageDetails.file_path}` : posterPlaceholder

  return (
    <div className = 'flex gap-2 items-start p-4 w-full z-1'>
      <Poster alt = {alt} hasBackdrop = {hasBackdrop} imageDetails = {imageDetails!} src = {src} trailerHref = {trailerHref} />

      <Suspense fallback = {null}>
        <Essentials
          details = {details}
          hasBackdrop = {hasBackdrop}
          mediaType = {mediaType}
          releaseYear = {releaseYear}
          title = {title}
          tvShowRuntime = {runtime}
        />
      </Suspense>
    </div>
  )
}
