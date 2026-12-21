import Masthead from '@/app/components/media/hero/Masthead'
import type { MediaDetailsProps } from '@/types'

export default function Renderer({ details, mediaType }: MediaDetailsProps) {
  return (
    <>
      <Masthead details = {details} mediaType = {mediaType} />
    </>
  )
}
