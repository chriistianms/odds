'use server'

import type { MediaType } from '@/types'
import { discoverMedia } from '@/api'
import { redirect } from 'next/navigation'

export async function randomizeMedia(formData: FormData) {
  const userSelection = formData.get('mediaType')
  let mediaType: MediaType

  switch (userSelection) {
    case 'movie':
      mediaType = 'movie'
      break

    case 'tv':
      mediaType = 'tv'
      break

    default:
      mediaType = Math.random() < 0.5 ? 'movie' : 'tv'
  }

  const page = Math.floor(Math.random() * 500) + 1

  const discovery = await discoverMedia({ mediaType, page })

  const candidate = discovery.results[Math.floor(Math.random() * discovery.results.length)]

  redirect(`/media/${mediaType}/${candidate.id}`)
}
