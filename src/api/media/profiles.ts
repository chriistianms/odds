import { PersonProfilesResponse } from '@/types'
import { request } from '@/api/calls/requests'

export async function getPersonProfiles({ id }: { id: string }): Promise<PersonProfilesResponse> {
  const res = await request({
    db: 'tmdb',
    endpoint: `person/${id}/images`
  })

  return res.json()
}
