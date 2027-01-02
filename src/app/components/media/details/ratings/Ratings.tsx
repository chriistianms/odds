import Image from 'next/image'
import MediaDetailsLink from '@/app/components/media/details/MediaDetailsLink'
import ScrollShadow from '@/app/components/media/details/ScrollShadow'
import { MediaDetails, MediaType } from '@/types'
import { sortRatings } from '@/utils/barrel/server'

export default async function Ratings({ details, mediaType }: { details: MediaDetails, mediaType: MediaType }) {
  const ratings = await sortRatings(details, mediaType)

  return (
    <ScrollShadow>
      {ratings.map((rating) => {
        let appropriateBase

        switch (rating.base) {
          case '10':
            appropriateBase = '/10'
            break
          case '5':
            appropriateBase = '/5'
            break
          case '100':
            appropriateBase = '/100'
            break
          case '4':
            appropriateBase = '/4'
            break
          case '%':
            appropriateBase = '%'
            break
        }

        const hasRating = rating.rating && rating.rating !== -1
        const hasVoteCount = rating.key !== 'mdblist' && rating.key !== 'rogerEbert' && rating.rating !== undefined

        let ratingIcon = rating.validAsset

        if (hasRating && typeof rating.rating === 'number') {
          if (rating.key === 'rottenTomatoesCritics') {
            if (rating.certifiedFresh) {
              ratingIcon = rating.certified
            } else if (rating.rating >= 60) {
              ratingIcon = rating.fresh
            } else {
              ratingIcon = rating.rotten
            }
          } else if (rating.key === 'rottenTomatoesUsers') {
            if (rating.verifiedHot) {
              ratingIcon = rating.verified
            } else if (rating.rating >= 60) {
              ratingIcon = rating.positive
            } else {
              ratingIcon = rating.negative
            }
          }
        }

        return (
          <MediaDetailsLink href = {rating.href} key = {rating.key} place = {'ratings'}>
            <div className = 'flex gap-2 items-start'>
              <Image
                alt = {`${rating.alt} logo`}
                className = 'h-7 w-auto'
                loading = 'eager'
                src = {hasRating && ratingIcon ? ratingIcon : rating.nullAsset}
              />

              <div className = 'flex gap-0.5 items-baseline'>
                <span className = 'leading-none text-cows-milk text-xl'>
                  {hasRating ? rating.rating : 'N/A'}
                </span>

                {hasRating && (
                  <span className = 'text-dugong'>
                    {appropriateBase}
                  </span>
                )}
              </div>
            </div>

            {hasVoteCount && (
              <p className = 'text-wild-dove text-xs'>
                {rating.votes} votes
              </p>
            )}
          </MediaDetailsLink>
        )
      })}
    </ScrollShadow>
  )
}
