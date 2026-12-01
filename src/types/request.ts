export interface RequestParameters {
  endpoint: string
  params?: Record<string, RequestValue>
}

export type RequestValue = string | number | boolean
