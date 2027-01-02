import '@/app/globals.css'
import type { Metadata } from 'next'
import { Header } from '@/app/components/barrel/client'
import { IM_Fell_English, Inter, JetBrains_Mono, Lato, Newsreader, Poppins } from 'next/font/google'
import { satoshiBold, tiemposBold, tiemposRegularItalic } from '@/app/fonts'

const imFellEnglish = IM_Fell_English({
  variable: '--im-fell-english',
  weight: '400'
})
const inter = Inter({
  variable: '--inter'
})
const jetbrainsMono = JetBrains_Mono({
  variable: '--jetbrains-mono'
})
const lato = Lato({
  variable: '--lato',
  weight: ['700', '900']
})
const newsreader = Newsreader({
  variable: '--newsreader',
})
const poppins = Poppins({
  variable: '--poppins',
  weight: '600'
})

const fonts = [
  imFellEnglish,
  inter,
  jetbrainsMono,
  lato,
  newsreader,
  poppins,
  satoshiBold,
  tiemposBold,
  tiemposRegularItalic
]

export const metadata: Metadata = {
  description: '\'odds\' is a Movie and TV Show picker that helps you decide what to watch, powered by TMDB.',
  title: {
    default: 'odds',
    template: '%s • odds'
  }
}

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      className = {fonts.map((font) => font.variable).join(' ')}
      lang = 'en'
    >
      <body className = 'bg-dreamless-sleep flex flex-col font-inter items-center min-h-dvh'>
        <Header />
        <main className = 'flex flex-1 flex-col items-center w-full'>
          {children}
        </main>
      </body>
    </html>
  )
}
