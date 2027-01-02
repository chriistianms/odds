'use client'

import Link from 'next/link'
import { IconPlayerPlayFilled } from '@tabler/icons-react'
import { vibrate } from '@/utils/barrel/client'

export default function TrailerLink({ href, place }: { href: string, place: 'backdrop' | 'poster' }) {
  if (!href) return null

  const isBackdrop = place === 'backdrop'

  return (
    <Link
      className = {`-translate-x-1/2 -translate-y-1/2 absolute bg-thamar-black/65 flex items-center justify-center left-1/2 rounded-full ${isBackdrop ? 'size-14' : 'size-11'} text-cows-milk top-1/2 transition z-1`}
      href = {href}
      onClick = {vibrate}
      rel = 'noopener noreferrer'
      target = '_blank'
    >
      <IconPlayerPlayFilled size = {isBackdrop ? 26 : 20} />
    </Link>
  )
}
