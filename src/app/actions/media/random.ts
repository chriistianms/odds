'use server'

import type { MediaSelection } from '@/types'
import { isMediaType } from '@/utils/barrel/server'
import { pickRandomMedia } from '@/services'
import { redirect } from 'next/navigation'

export async function randomizeMedia(formData: FormData) {
  const selected = formData.get('mediaType')
  const selection: MediaSelection =
    typeof selected === 'string' &&
    (selected === 'all' || isMediaType(selected))
      ? selected
      : 'all'

  const pick = await pickRandomMedia(selection)

  redirect(`/media/${pick.mediaType}/${pick.id}`)
}
