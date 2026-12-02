'use client'

import Link from 'next/link'
import { BackToHome } from '@/app/components/client'
import { Suspense } from 'react'
import { vibrate } from '@/utils/client'

export default function Brand() {
  return (
    <header className = 'border-b-2 border-carbon-fibre flex items-center justify-between px-4 py-3 text-cows-milk w-full'>
      <Link
        href = '/'
        onClick = {vibrate}
      >
        <h1 className = 'font-poppins text-4xl'>odds</h1>
      </Link>

      <Suspense fallback = {null}>
        <BackToHome />
      </Suspense>
    </header>
  )
}
