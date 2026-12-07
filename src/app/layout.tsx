import '@/app/globals.css'
import localFont from 'next/font/local'
import type { Metadata } from 'next'
import { Brand } from '@/app/components/server'
import { IM_Fell_English, Inter, JetBrains_Mono, Poppins } from 'next/font/google'

const im_fell_english = IM_Fell_English({ variable: '--im-fell-english', weight: '400' })
const inter = Inter({ variable: '--inter' })
const jetbrains_mono = JetBrains_Mono({ variable: '--jetbrains-mono' })
const poppins = Poppins({ variable: '--poppins', weight: '600' })

const tiemposBold = localFont({ src: './fonts/tiempos-headline/bold.woff2', variable: '--tiempos-bold' })
const tiemposRegular = localFont({ src: './fonts/tiempos-headline/regularItalic.woff2', variable: '--tiempos-regular' })

const fonts = [im_fell_english, inter, jetbrains_mono, poppins, tiemposBold, tiemposRegular]

export const metadata: Metadata = {
  description: 'odds is movie and tv show picker that helps you decide what to watch, powered by the tmdb database.',
  title: {
    default: 'odds • Media Randomizer',
    template: '%s • odds'
  }
}

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      className = {fonts.map((font) => font.variable).join(' ')}
      lang = 'en'
    >
      <body className = 'bg-dreamless-sleep flex flex-col font-inter items-center justify-start min-h-screen'>
        <Brand />
        <main className = 'flex flex-col items-center justify-start w-full'>
          {children}
        </main>
      </body>
    </html>
  )
}
