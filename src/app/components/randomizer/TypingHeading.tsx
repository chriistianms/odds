'use client'

import { useEffect, useState } from 'react'

const title = 'What are we\nwatching\ntoday?'

const eraseSpeed = 30
const pauseAtEnd = 2000
const pauseAtStart = 250
const typeSpeed = 60

export default function TypingHeading() {
  const [visibleText, setVisibleText] = useState(title)

  useEffect(() => {
    let deleting = true
    let index = title.length
    let timeoutId: number

    const step = () => {
      if (!deleting) {
        index += 1
        setVisibleText(title.slice(0, index))

        if (index === title.length) {
          deleting = true
          timeoutId = window.setTimeout(step, pauseAtEnd)
        } else {
          timeoutId = window.setTimeout(step, typeSpeed)
        }
        return
      }

      index -= 1
      setVisibleText(title.slice(0, index))

      if (index === 0) {
        deleting = false
        timeoutId = window.setTimeout(step, pauseAtStart)
      } else {
        timeoutId = window.setTimeout(step, eraseSpeed)
      }
    }

    timeoutId = window.setTimeout(step, pauseAtEnd)

    return () => window.clearTimeout(timeoutId)
  }, [])

  return (
    <h1 className = 'font-im-fell-english min-h-[3lh] text-5xl text-antique-paper text-center whitespace-pre-line'>
      {visibleText}
      <span
        aria-hidden = 'true'
        className = 'animate-typing-blink bg-antique-paper h-[0.7em] inline-block ml-1 rounded w-[0.05em]'
      />
    </h1>
  )
}
