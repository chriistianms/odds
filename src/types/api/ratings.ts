export interface MediaIdsResponse {
  ids: {
    imdb: string,
    mdblist: string,
    tmdb: number
  }
  links: {
    imdb: string
    letterboxd: string,
    mdblist: string,
    metacritic: string,
    rottentomatoes: string,
  }
}

export interface MediaRating {
  rating: number
  votes?: number | null
  certified_fresh?: boolean
}

export type MediaRatingsResponse = Record<string, MediaRating | null>
