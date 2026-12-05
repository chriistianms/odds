import 'server-only'
import type { RequestParameters } from '@/types'
import { tmdbApiKey, tmdbBaseUrl } from '@/constants/server'

export async function request({ endpoint, params = {} }: RequestParameters) {
  if (!tmdbApiKey) throw new Error('tmdb_api_key is not configured.')
  if (!tmdbBaseUrl) throw new Error('api_url is not configured.')

  const url = new URL(`${tmdbBaseUrl}/${endpoint}`)

  url.searchParams.set('api_key', tmdbApiKey)

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value))
  }

  return fetch(url)
}
