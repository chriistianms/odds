import Link from 'next/link'

export default function Brand() {
  return (
    <header className = 'border-b-2 border-carbon-fibre flex gap-4 items-center justify-start p-3 w-full'>
      <Link
        href = '/'
      >
        <h1 className = 'font-poppins text-4xl text-cows-milk'>odds</h1>
      </Link>
    </header>
  )
}
