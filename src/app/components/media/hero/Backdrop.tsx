import Image from 'next/image'
import TrailerLink from '@/app/components/media/hero/TrailerLink'
import { BackdropProps } from '@/types'
import { tmdbBaseImageUrl } from '@/constants/barrel/client'

export default async function Backdrop({ backdropDetails, details, trailerHref }: BackdropProps) {
  if (!backdropDetails) return null

  const releaseYear = (details.release_date ?? details.first_air_date)?.slice(0, 4) || 'Unknown year'
  const title = details.title ?? details.name ?? 'Unknown title'

  return (
    <div className = '-mb-11 relative w-full'>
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
        className = '-bottom-1 absolute bg-linear-to-b from-transparent h-60 inset-x-0 pointer-events-none to-dreamless-sleep via-dreamless-sleep/55'
      />

      <TrailerLink href = {trailerHref} place = 'backdrop' />
    </div>
  )
}
