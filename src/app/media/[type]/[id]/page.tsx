import type { MediaRouteProps } from '@/types'
import { Loader } from '@/app/components/barrel/client'
import { Resolver } from '@/app/components/barrel/server'
import { Suspense } from 'react'

export { generateMetadata } from '@/utils/barrel/server'

export default function MediaRoute({ params }: MediaRouteProps) {
  return (
    <Suspense fallback = {<Loader />}>
      <Resolver params = {params} />
    </Suspense>
  )
}
