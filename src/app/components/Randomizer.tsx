'use client'

import { Picker, Submit } from '@/app/components/client/controls'
import { randomizeMedia } from '@/app/actions/random'

export default function Randomizer() {
  return (
    <form
      action = {randomizeMedia}
      className = 'flex flex-col gap-4 items-center justify-start w-full'
    >
      <Picker />
      <Submit />
    </form>
  )
}
