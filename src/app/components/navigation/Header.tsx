'use client'

import Link from 'next/link'
import { BackToHome } from '@/app/components/client'
import { Suspense } from 'react'
import { vibrate } from '@/utils'

export default function Header() {
  return (
    <header className = 'border-b-2 border-carbon-fibre flex items-center justify-between px-4 py-3 text-cows-milk w-full'>
      <Link
        className = 'font-poppins text-4xl'
        href = '/'
        onClick = {vibrate}
      >
        odds
      </Link>

      <Suspense fallback = {null}>
        <BackToHome />
      </Suspense>
    </header>
  )
}
