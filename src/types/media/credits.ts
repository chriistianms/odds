export interface CastAndCrewResponse {
  cast: {
    character: string
    id: number
    known_for_department: string
    name: string
    original_name: string
    profile_path: string
  }[]
  crew: {
    job: string
    id: number
    known_for_department: string
    name: string
    original_name: string
    profile_path: string
  }[]
}
