'use client'

import BackToHome from '@/app/components/navigation/BackToHome'
import Link from 'next/link'
import { Suspense } from 'react'
import { vibrate } from '@/utils/barrel/client'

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
