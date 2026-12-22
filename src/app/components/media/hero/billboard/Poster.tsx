'use client'

import Image from 'next/image'
import { IconX } from '@tabler/icons-react'
import { PosterProps } from '@/types'
import { useRef } from 'react'
import { vibrate } from '@/utils/barrel/client'

export default function Poster({ alt, imageDetails, src }: PosterProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button
        onClick = {() => {
          vibrate()
          dialogRef.current?.showModal()
        }}
        type = 'button'
      >
        <div className = 'aspect-[2/3] border-3 border-coconut-butter h-45 rounded-md shrink-0'>
          <Image
            alt = {alt}
            className = 'h-full rounded-xs w-full'
            height = {imageDetails?.height}
            loading = 'eager'
            src = {src}
            width = {imageDetails?.width}
          />
        </div>
      </button>

      <dialog className = 'bg-transparent fixed h-dvh inset-0 max-h-none max-w-none w-screen' ref = {dialogRef}>
        <div className = 'bg-armour-wash/90 flex h-full items-center justify-center relative w-full'>
          <button
            className = 'absolute bg-thamar-black border-2 border-armour-wash p-2 right-4 rounded-full text-cows-milk top-4 z-3'
            onClick = {() => {
              vibrate()
              dialogRef.current?.close()
            }}
          >
            <IconX size = {30} stroke = {3} />
          </button>

          <Image
            alt = {alt}
            className = 'animate-poster-grow object-contain p-4'
            fill
            loading = 'eager'
            sizes = '(max-width: 640px) 92vw, 66.7vh'
            src = {src}
          />
        </div>
      </dialog>
    </>
  )
}
