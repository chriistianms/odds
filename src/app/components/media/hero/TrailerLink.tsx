'use client'

import Link from 'next/link'
import { IconPlayerPlayFilled } from '@tabler/icons-react'
import { vibrate } from '@/utils/barrel/client'

export default function TrailerLink({ href, place }: { href: string, place: 'backdrop' | 'poster' }) {
  if (!href) return null

  const isBackdrop = place === 'backdrop'

  return (
    <Link
      aria-label = 'Watch trailer'
      className = {`absolute bg-thamar-black/65 flex items-center justify-center left-1/2 rounded-full text-cows-milk top-1/2 transition -translate-x-1/2 -translate-y-1/2 z-1 hover:bg-thamar-black/85 hover:scale-105 ${isBackdrop ? 'size-14' : 'size-11'}`}
      href = {href}
      onClick = {vibrate}
      rel = 'noopener noreferrer'
      target = '_blank'
    >
      <IconPlayerPlayFilled size = {isBackdrop ? 26 : 20} />
    </Link>
  )
}
