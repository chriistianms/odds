import { Randomizer, TypingHeading } from '@/app/components/client'

export default function Landing() {
  return (
    <>
      <div className = 'flex flex-col gap-7 items-center justify-center py-15'>
        <h3 className = 'font-bold font-jetbrains-mono text-brindle text-center tracking-wide uppercase'>let the odds decide</h3>
        <TypingHeading />
      </div>

      <Randomizer />
    </>
  )
}
