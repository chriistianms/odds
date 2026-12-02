import { IconArrowRight } from '@tabler/icons-react'
import { useFormStatus } from 'react-dom'

export default function Submit() {
  const { pending } = useFormStatus()

  return (
    <button
      className = {` ${!pending && 'bg-kiss-of-the-scorpion'} ${pending && 'bg-minotaurus-brown'} flex font-inter font-bold gap-1 group items-center justify-center py-4 rounded-lg text-lg text-peach-breeze w-full`}
      disabled = {pending}
      onClick = {() => navigator.vibrate?.([30, 40, 30])}
      type = 'submit'
    >
      <span>Randomize pick</span>
      <IconArrowRight className = {`duration-50 transition-transform ${pending && 'translate-x-5'}`} stroke = {2} />
    </button>
  )
}
