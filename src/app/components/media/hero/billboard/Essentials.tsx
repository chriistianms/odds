'use client'

import Link from 'next/link'
import React from 'react'
import { EssentialsProps } from '@/types'
import { tmdbPublicBaseUrl } from '@/constants/barrel/client'
import { vibrate } from '@/utils/barrel/client'

export default function Essentials({ details, hasBackdrop, mediaType, releaseYear, title, tvShowRuntime = '' }: EssentialsProps) {
  const differentTitleTags = [
    'h1',
    'h2'
  ] as const

  const originalTitle = details.original_title ?? details.original_name ?? 'Unknown original title'

  const displayedMediaType = mediaType === 'movie' ? 'Movie' : 'TV Show'

  const essentials = [
    releaseYear,
    displayedMediaType,
    tvShowRuntime
  ]

  return (
    <div className = {`flex flex-col flex-1 gap-2 items-start min-w-0 ${hasBackdrop && 'pt-5'}`}>
      {differentTitleTags.map((Tag) => {
        const isFirstTitle = Tag === 'h1'
        const isOriginalTitleDifferent = originalTitle !== title

        if (!isFirstTitle && !isOriginalTitleDifferent) {
          return null
        }

        return (
          <Link
            href = {`${tmdbPublicBaseUrl}/${mediaType}/${details.id}`}
            key = {Tag}
            onClick = {vibrate}
            rel = 'noopener noreferrer'
            target = '_blank'
          >
            <Tag className = {`${isFirstTitle ? 'font-tiempos-bold' : 'font-tiempos-regular-italic'} leading-tight line-clamp-2 ${isFirstTitle ? 'text-2xl text-daisy-white' : 'text-dugong text-lg'} tracking-wide w-full wrap-break-word`}>
              {isFirstTitle ? title : originalTitle}
            </Tag>
          </Link>
        )
      })}

      <div className = 'flex flex-wrap gap-1 items-center text-march-wind text-sm'>
        {essentials.map((bit, key) => {
          if (!bit) return

          const isFirst = key === 0

          return (
            <React.Fragment key = {key}>
              {!isFirst && <span>&middot;</span>}

              <p>{bit}</p>
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}
