'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { vibrate } from '@/utils/barrel/client'

export default function MediaDetailsLink({ children, href, place }: { children: ReactNode, href: string | undefined, place: 'credits' | 'ratings' }) {
  return (
    <Link
      className = {`flex flex-col font-lato gap-1 ${place === 'credits' ? 'items-center w-fit' : 'items-start justify-center'} shrink-0 text-sm`}
      href = {href!}
      onClick = {vibrate}
      rel = 'noopener noreferrer'
      target = '_blank'
    >
      {children}
    </Link>
  )
}
