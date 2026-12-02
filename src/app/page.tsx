import { Randomizer } from '@/app/components/client'

export default function Landing() {
  return (
    <>
      <div className = 'flex flex-col gap-3 items-center justify-center py-10'>
        <h3 className = 'font-bold font-jetbrains-mono text-brindle text-center tracking-wide uppercase'>let the odds decide</h3>
        <h2 className = 'font-im-fell-english text-antique-paper text-6xl text-center'>What are we<br /> watching<br />today?</h2>
      </div>

      <Randomizer />
    </>
  )
}
