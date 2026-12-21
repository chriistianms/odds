import { Randomizer, TypingHeading } from '@/app/components/barrel/client'

export default function Landing() {
  return (
    <>
      <section className = 'flex flex-col gap-7 items-center justify-center py-15'>
        <p className = 'font-bold font-jetbrains-mono text-brindle text-center tracking-wide uppercase'>let the odds decide</p>
        <TypingHeading />
      </section>

      <Randomizer />
    </>
  )
}
