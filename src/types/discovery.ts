interface DiscoveryCandidate {
  id: number
}

export interface DiscoveryResponse {
  page: number
  results: DiscoveryCandidate[]
  total_pages: number
  total_results: number
}
