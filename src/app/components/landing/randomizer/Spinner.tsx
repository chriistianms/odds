// import { IconDeviceTvOld, IconMovie, IconSparkles2 } from '@tabler/icons-react'

export default function Spinner() {
  // const icons = [IconDeviceTvOld, IconMovie, IconSparkles2]

  return (
    <div
      aria-hidden = 'true'
      className = 'bg-linear-to-b border-4 border-cornmeal flex from-bridal-heath items-center justify-center p-2 relative rounded-4xl to-soft-pillow w-[90%]'
    >
      <div className = '-top-3 -translate-x-1/2 absolute bg-linear-to-b flex from-song-of-summer h-5 items-center justify-center left-1/2 rounded-full to-bread-and-butter w-32'>
        <div className = 'bg-just-peachy/80 h-1 rounded-full w-1/2' />
      </div>

      <div className = 'bg-lotion border border-blank-canvas flex h-[180px] items-center justify-center p-4 rounded-3xl w-full'>
        <div className = 'bg-fatback border-2 border-almeja h-[140px] p-1 rounded-2xl w-full'>
          <div className = 'divide-almeja divide-x-2 grid grid-cols-3 place-items-center'>
            
          </div>
        </div>
      </div>
    </div>
  )
}
