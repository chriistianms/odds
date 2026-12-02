'use client'

import Link from 'next/link'
import { IconArrowLeft } from '@tabler/icons-react'
import { usePathname } from 'next/navigation'
import { vibrate } from '@/utils/client'

export default function BackToHome() {
  const pathname = usePathname()

  if (pathname === '/') return null

  return (
    <Link
      className = 'active:-translate-x-5 duration-50 transition-transform'
      href = '/'
      onClick = {vibrate}
    >
      <IconArrowLeft
        size = {30}
      />
    </Link>
  )
}
