import CastAndCrew from '@/app/components/media/details/credits/CastAndCrew'
import { MediaDetails, MediaType } from '@/types'
import { getMediaCastAndCrew } from '@/api'

export default async function Credits({ details, mediaType }: { details: MediaDetails, mediaType: MediaType }) {
  const credits = await getMediaCastAndCrew({ id: String(details.id), mediaType })

  return (
    <section className = 'w-full flex flex-col items-start gap-4'>
      {credits.cast && (
        <div className = 'w-full flex flex-col items-start gap-2'>
          <h3 className = 'font-lato font-black text-crisp-cotton text-2xl'>Cast</h3>

          <CastAndCrew credits = {credits} type = 'cast' />
        </div>
      )}

      {credits.crew && (
        <div className = 'w-full flex flex-col items-start gap-2'>
          <h3 className = 'font-lato font-black text-crisp-cotton text-2xl'>Crew</h3>

          <CastAndCrew credits = {credits} type = 'crew' />
        </div>
      )}
    </section>
  )
}
