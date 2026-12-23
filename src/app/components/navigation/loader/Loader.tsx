import Spinner from '@/app/components/navigation/loader/Spinner'

export default function Loader() {
  return (
    <section className = 'flex flex-1 flex-col font-tiempos-bold gap-7 items-center justify-center text-2xl text-center text-daisy-white w-full'>
      <h1 className = 'justify-center tracking-wider'>Cue the details…</h1>

      <Spinner />

      <p className = 'font-inter font-medium text-base text-wild-dove tracking-wide'>
        Finding your next watch
      </p>
    </section>
  )
}
