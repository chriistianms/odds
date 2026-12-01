import type { MissingMediaProps } from '@/types'

export default function Missing({ id }: MissingMediaProps) {
  return (
    <h1 className = 'text-center'>you tried visiting an invalid id ({id})</h1>
  )
}
