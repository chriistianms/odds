import 'server-only'
import type { RequestParams } from '@/types'
import { reeldbApiKey, reeldbBaseUrl, tmdbApiKey, tmdbBaseUrl } from '@/constants/barrel/server'

export async function request({ db, endpoint, params = {} }: RequestParams) {
  const apiKey = db === 'reeldb' ? reeldbApiKey : tmdbApiKey
  const baseUrl = db === 'reeldb' ? reeldbBaseUrl : tmdbBaseUrl

  if (!apiKey) throw new Error('api key is not configured.')
  if (!baseUrl) throw new Error('api base url is not configured.')

  const apiKeyParam = db === 'reeldb' ? 'apikey' : 'api_key'

  const url = new URL(`${baseUrl}/${endpoint}`)

  url.searchParams.set(apiKeyParam, apiKey)

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value))
  }

  return fetch(url)
}
