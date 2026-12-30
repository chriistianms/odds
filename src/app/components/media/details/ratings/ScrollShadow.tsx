'use client'

import {
  type ReactNode,
  useEffect,
  useRef,
  useState
} from 'react'

export default function ScrollShadow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ left: false, right: false })

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const update = () => {
      const maxScroll = element.scrollWidth - element.clientWidth
      setEdges({
        left: element.scrollLeft > 1,
        right: element.scrollLeft < maxScroll - 1,
      })
    }

    update()
    element.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(element)

    return () => {
      element.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [])

  return (
    <div className = 'relative w-full'>
      <div className = 'always-show-scrollbar flex gap-4 items-start overflow-x-auto overflow-y-hidden pb-1 w-full' ref = {ref}>
        {children}
      </div>

      {edges.left && (
        <div aria-hidden className = 'absolute bg-gradient-to-r from-dreamless-sleep inset-y-0 left-0 pointer-events-none to-transparent via-dreamless-sleep/80 w-8' />
      )}
      {edges.right && (
        <div aria-hidden className = 'absolute bg-gradient-to-l from-dreamless-sleep inset-y-0 pointer-events-none right-0 to-transparent via-dreamless-sleep/80 w-8' />
      )}
    </div>
  )
}
