'use client'

import Picker from '@/app/components/randomizer/controls/Picker'
import Submit from '@/app/components/randomizer/controls/Submit'
import { randomizeMedia } from '@/app/actions'

export default function Randomizer() {
  return (
    <form action = {randomizeMedia} className = 'flex flex-col gap-10 items-center px-4 w-full'>
      <Picker />
      <Submit />
    </form>
  )
}
