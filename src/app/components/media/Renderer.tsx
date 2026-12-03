import type { MediaDetailsProps } from '@/types'
import { Masthead } from '@/app/components/server'

export default function Renderer({ details, mediaType }: MediaDetailsProps) {
  return (
    <>
      <Masthead details = {details} mediaType = {mediaType} />
    </>
  )
}
