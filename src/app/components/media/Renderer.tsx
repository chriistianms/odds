import Details from '@/app/components/media/details/Details'
import Hero from '@/app/components/media/hero/Hero'
import type { MediaDetailsProps } from '@/types'

export default function Renderer({ details, mediaType }: MediaDetailsProps) {
  return (
    <>
      <Hero details = {details} mediaType = {mediaType} />

      <Details details = {details} mediaType = {mediaType} />
    </>
  )
}
