export interface SeasonResponse {
  episodes: Array<{
    runtime: number | null
  }>
}

export interface TvShowResponse {
  seasons: Array<{
    season_number: number
  }>
}
