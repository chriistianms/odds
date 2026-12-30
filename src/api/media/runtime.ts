import type { SeasonResponse, TvShowResponse } from '@/types'
import { request } from '@/api/calls/requests'
import { runtimeConverter } from '@/utils/barrel/server'

export async function getTvShowRuntime(id: string): Promise<string | null> {
  const res = await request({
    db: 'tmdb',
    endpoint: `tv/${id}`
  })

  const show: TvShowResponse = await res.json()
  const seasons = await Promise.all(
    show.seasons.map(async ({ season_number }) => {
      const seasonRes = await request({
        db: 'tmdb',
        endpoint: `tv/${id}/season/${season_number}`
      })

      const season: SeasonResponse = await seasonRes.json()
      return season.episodes ?? []
    })
  )

  const totalRuntime = seasons
    .flat()
    .reduce((total, { runtime }) => total + (runtime ?? 0), 0)

  return runtimeConverter(totalRuntime)
}
