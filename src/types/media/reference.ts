export type MediaType = 'movie' | 'tv'

export interface DiscoveryParameters {
  mediaType: MediaType
  page: number
}

export interface MediaReference {
  id: string
  mediaType: MediaType
}
