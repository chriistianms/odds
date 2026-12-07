export interface MediaCertification {
  certification: string
  country: string | null
}

export interface MovieCertificationResponse {
  results: {
    iso_3166_1: string
    release_dates: {
      certification: string
    }[]
  }[]
}

export interface TvCertificationResponse {
  results: {
    iso_3166_1: string
    rating: string
  }[]
}
