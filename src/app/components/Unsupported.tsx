import type { UnsupportedMediaProps } from '@/types'

export default function Unsupported({ mediaType }: UnsupportedMediaProps) {
  return (
    <h1 className = 'text-center'>you tried visiting an invalid media type ({mediaType})</h1>
  )
}
