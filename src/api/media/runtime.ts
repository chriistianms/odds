import 'server-only'
import { request } from '@/api'
import { runtimeConverter } from '@/utils'

interface TvShowResponse {
  seasons: Array<{
    season_number: number
  }>
}

interface SeasonResponse {
  episodes: Array<{
    runtime: number | null
  }>
}

export async function getTvShowRuntime(id: string): Promise<string> {
  const res = await request({
    endpoint: `tv/${id}`
  })

  const show: TvShowResponse = await res.json()
  const seasons = await Promise.all(
    show.seasons.map(async ({ season_number }) => {
      const seasonRes = await request({
        endpoint: `tv/${id}/season/${season_number}`
      })

      const season: SeasonResponse = await seasonRes.json()
      return season.episodes
    })
  )

  const totalRuntime = seasons
    .flat()
    .reduce((total, { runtime }) => total + (runtime ?? 0), 0)

  return runtimeConverter(totalRuntime)
}
