type RequestParamsValues = string | number | boolean

export interface RequestParams {
  endpoint: string
  params?: Record<string, RequestParamsValues>
}
