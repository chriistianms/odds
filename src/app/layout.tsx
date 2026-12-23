import '@/app/globals.css'
import localFont from 'next/font/local'
import type { Metadata } from 'next'
import { Header } from '@/app/components/barrel/client'
import { IM_Fell_English, Inter, JetBrains_Mono, Poppins } from 'next/font/google'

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
const poppins = Poppins({
  variable: '--poppins',
  weight: '600'
})

const tiemposBold = localFont({
  src: './fonts/tiempos-headline/bold.woff2',
  variable: '--tiempos-bold'
})
const tiemposRegularItalic = localFont({
  src: './fonts/tiempos-headline/regularItalic.woff2',
  variable: '--tiempos-regular-italic'
})

const fonts = [
  imFellEnglish,
  inter,
  jetbrainsMono,
  poppins,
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
