import Backdrop from '@/app/components/media/hero/Backdrop'
import Billboard from '@/app/components/media/hero/billboard/Billboard'
import { MediaDetailsProps } from '@/types'
import { Suspense } from 'react'
import { getMediaBackdrop } from '@/api'

export default async function Masthead({ details, mediaType }: MediaDetailsProps) {
  const backdropDetails = await getMediaBackdrop({ id: String(details.id), mediaType })

  return (
    <div className = 'flex flex-col items-center w-full'>
      <Suspense
        fallback = {
          <div aria-hidden = 'true' className = '-mb-11 aspect-video w-full' />
        }
      >
        <Backdrop backdropDetails = {backdropDetails!} details = {details} />
      </Suspense>

      <Billboard details = {details} hasBackdrop = {Boolean(backdropDetails)} mediaType = {mediaType} />
    </div>
  )
}
