import type { MediaRouteProps } from '@/types'
import { Resolver } from '@/app/components/server/controls'
import { Suspense } from 'react'

export { generateMetadata } from '@/utils/server'

export default function MediaRoute({ params }: MediaRouteProps) {
  return (
    <Suspense fallback = {<p>loading details...</p>}>
      <Resolver params = {params} />
    </Suspense>
  )
}
