import type { MediaChoice, MediaSelection } from '@/types'
import { useEffect, useState } from 'react'
import { vibrate } from '@/utils/client'

const choices: MediaChoice[] = [
  { id: 'all', label: 'All', value: 'all' },
  { id: 'movies', label: 'Movies', value: 'movie' },
  { id: 'tv', label: 'TV Shows', value: 'tv' }
]

export default function Picker() {
  const [selected, setSelected] = useState<MediaSelection | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('mediaType')

    const frame = requestAnimationFrame(() => {
      const savedChoice = choices.find((choice) => choice.value === saved)?.value
      setSelected(savedChoice ?? 'all')
    })

    return () => cancelAnimationFrame(frame)
  }, [])

  const selectedIndex = choices.findIndex((choice) => choice.value === selected)

  return (
    <div className = 'bg-chromaphobic-black p-1 rounded-full text-lg text-wild-dove w-full'>
      <div className = 'grid grid-cols-3 relative'>
        {selected !== null && (
          <div
            aria-hidden = 'true'
            className = 'absolute animate-selector-pill-enter bg-crisp-cotton duration-100 inset-y-0 left-0 rounded-full transition-transform w-1/3'
            style = {{ transform: `translateX(${selectedIndex * 100}%)` }}
          />
        )}

        {choices.map((choice) => (
          <div key = {choice.id}>
            <input
              checked = {selected === choice.value}
              className = 'peer sr-only'
              id = {choice.id}
              name = 'mediaType'
              onClick = {vibrate}
              onChange = {() => {
                setSelected(choice.value)
                localStorage.setItem('mediaType', choice.value)
              }}
              type = 'radio'
              value = {choice.value}
            />

            <label
              className = 'duration-100 flex font-inter font-medium items-center justify-center peer-checked:text-armour-wash px-2 py-2 relative rounded-full text-center transition-colors w-full z-10'
              htmlFor = {choice.id}
            >
              {choice.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}
