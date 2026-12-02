'use client'

import { Picker, Submit } from '@/app/components/client/controls'
import { randomizeMedia } from '@/app/actions/random'

export default function Randomizer() {
  return (
    <form
      action = {randomizeMedia}
      className = 'flex flex-col gap-10 items-center justify-start px-4 w-full'
    >
      <Picker />
      <Submit />
    </form>
  )
}
