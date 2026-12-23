import { InvalidMediaPageParams } from '@/types'

export default function UnsupportedUrl({ errorType, invalidParam }: InvalidMediaPageParams) {
  const redirect = errorType === 'id' ? 0 : 1

  const textsVariants = [
    [
      'id',
      'doesn\'t exist in TMDB'
    ],
    [
      'media type',
      'is not supported'
    ]
  ]

  return (
    <section
      className = 'flex flex-1 flex-col gap-5 items-center justify-center px-6 text-center w-full'
    >
      <h1
        className = 'font-tiempos-bold text-2xl text-daisy-white tracking-wider'
      >
        Unsupported {textsVariants[redirect][0]}
      </h1>

      <p className = 'font-inter font-medium text-base text-wild-dove tracking-wide w-full'>
        You tried visiting the {textsVariants[redirect][0]} <span className = 'inline-flex max-w-full'>&quot;<span className = 'min-w-0 text-kiss-of-the-scorpion truncate'>{invalidParam}</span>&quot;</span>, which {textsVariants[redirect][1]}.
      </p>
    </section>
  )
}
