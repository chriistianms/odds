import { IconArrowRight } from '@tabler/icons-react'
import { useFormStatus } from 'react-dom'

export default function Submit() {
  const { pending } = useFormStatus()

  return (
    <button
      className = 'bg-kiss-of-the-scorpion flex font-inter font-medium gap-1 items-center justify-center py-4 rounded-lg text-lg text-peach-breeze w-full'
      disabled = {pending}
      type = 'submit'
    >
      <span>Randomize pick</span>
      <IconArrowRight stroke = {1.5} />
    </button>
  )
}
