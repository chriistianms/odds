import { ArtworkData } from '@/types'

export function getHighestRatedArtwork(images?: ArtworkData[]): ArtworkData | undefined {
  return images?.reduce<ArtworkData | undefined>((best, image) => {
    if (
      !best || (image.vote_average ?? -1) > (best.vote_average ?? -1) || (image.vote_average === best.vote_average && (image.vote_count ?? 0) > (best.vote_count ?? 0))
    ) {
      return image
    }

    return best
  }, undefined)
}
