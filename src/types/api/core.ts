type RequestParamsValues = string | number | boolean

export interface RequestParams {
  db: 'reeldb' | 'tmdb'
  endpoint: string
  params?: Record<string, RequestParamsValues>
}
