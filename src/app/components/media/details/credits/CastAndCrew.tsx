import Image from 'next/image'
import MediaDetailsLink from '@/app/components/media/details/MediaDetailsLink'
import ScrollShadow from '@/app/components/media/details/ScrollShadow'
import { CastAndCrewResponse } from '@/types'
import { IconArrowDown } from '@tabler/icons-react'
import { getPersonProfiles } from '@/api'
import { profilePlaceholder } from '@/assets'
import { tmdbBaseImageUrl, tmdbPublicBaseUrl } from '@/constants/barrel/client'

export default async function CastAndCrew({ credits, type }: { credits: CastAndCrewResponse, type: 'cast' | 'crew' }) {
  return (
    <ScrollShadow>
      {await Promise.all(credits[type].map(async (member, index) => {
        const profile = (await getPersonProfiles({ id: String(member.id) }))?.profiles?.[0]

        const src = profile ? `${tmdbBaseImageUrl}${profile.file_path}` : profilePlaceholder
        const role = 'character' in member
          ? member.character
          : 'job' in member
            ? member.job
            : undefined

        return (
          <MediaDetailsLink href = {`${tmdbPublicBaseUrl}/person/${String(member.id)}`} key = {`${member.id}-${index}`} place = 'credits'>
            <Image
              alt = {`${member.name}'s profile`}
              className = 'aspect-[2/3] border-2 border-icy-tundra h-40 rounded-sm w-auto'
              height = {profile?.height}
              loading = 'eager'
              src = {src}
              width = {profile?.width}
            />

            <span className = 'max-w-[100px] text-center text-cows-milk truncate w-[85%]'>
              {member.name ?? member.original_name}
            </span>

            {role && <IconArrowDown className = 'text-cows-milk' />}

            <span className = 'max-w-[100px] text-center text-cows-milk truncate w-[85%]'>
              {role}
            </span>
          </MediaDetailsLink>
        )
      }))}
    </ScrollShadow>
  )
}
