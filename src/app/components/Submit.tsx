import { IconDice5 } from '@tabler/icons-react'
import { useFormStatus } from 'react-dom'

export default function Submit() {
  const { pending } = useFormStatus()

  return (
    <button
      className = 'active:scale-99 bg-strawberry border-3 border-cheese-powder flex items-center justify-center overflow-hidden px-9 py-3 rounded-full transition-transform'
      disabled = {pending}
      type = 'submit'
    >
      <div className = 'flex items-center justify-center text-sugar-milk'>
        <IconDice5
          aria-hidden = 'true'
          className = {`${pending ? 'animate-spin' : ''} duration-300 shrink-0 transition-transform`}
          size = {25}
        />
        <div
          className = {`duration-300 ease-in-out grid ${pending ? 'grid-cols-[0fr]' : 'grid-cols-[1fr]'} ${pending ? 'opacity-0' : 'opacity-100 pl-2'} transition-all`}
        >
          <span
            className = {`duration-300 ease-in-out font-bold font-outfit overflow-hidden text-lg tracking-wider transition-transform ${pending ? 'translate-x-4' : 'translate-x-0'} uppercase whitespace-nowrap`}
          >
            spin the reel
          </span>
        </div>
      </div>
    </button>
  )
}
