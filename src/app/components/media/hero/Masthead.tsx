import { Backdrop, Billboard } from '@/app/components/server'
import { MediaDetailsProps } from '@/types'
import { Suspense } from 'react'

export default function Masthead({ details, mediaType }: MediaDetailsProps) {
  return (
    <div className = 'flex flex-col items-center justify-start w-full'>
      <Suspense
        fallback = {
          <div aria-hidden = 'true' className = '-mb-7 aspect-video w-full' />
        }
      >
        <Backdrop details = {details} mediaType = {mediaType} />
      </Suspense>

      <Billboard details = {details} mediaType = {mediaType} />
    </div>
  )
}
