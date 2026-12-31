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
  certified_fresh?: boolean
  rating: number
  verified_hot?: boolean
  votes?: number | null
}

export type MediaRatingsResponse = Record<string, MediaRating | null>
