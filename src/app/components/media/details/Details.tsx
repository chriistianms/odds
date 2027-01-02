import Blurb from '@/app/components/media/details/blurb/Blurb'
import Credits from '@/app/components/media/details/credits/Credits'
import Ratings from '@/app/components/media/details/ratings/Ratings'
import { MediaDetails, MediaType } from '@/types'

export default function Details({ details, mediaType }: { details: MediaDetails, mediaType: MediaType }) {
  return (
    <div className = 'flex flex-col gap-4 items-center justify-center px-4 w-full'>
      <Ratings details = {details} mediaType = {mediaType} />

      <Blurb details = {details} />

      <Credits details = {details} mediaType = {mediaType} />
    </div>
  )
}
