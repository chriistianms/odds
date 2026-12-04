import { PosterProps } from '@/types'
import Image from 'next/image'

export default function Poster({ alt, imageDetails, src }: PosterProps) {
  return (
    <div className = 'aspect-[2/3] border-3 border-coconut-butter h-45 rounded-md shrink-0'>
      <Image
        alt = {alt}
        className = 'h-full rounded-xs w-full'
        height = {imageDetails?.height}
        loading = 'eager'
        src = {src}
        width = {imageDetails?.width}
      />
    </div>
  )
}
