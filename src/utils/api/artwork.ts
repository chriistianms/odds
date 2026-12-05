import { ArtworkImage } from '@/types'

export function getBestRatedArtwork(images?: ArtworkImage[]): ArtworkImage | undefined {
  return images?.reduce<ArtworkImage | undefined>((best, image) => {
    if (
      !best ||
      (image.vote_average ?? -1) > (best.vote_average ?? -1) ||
      (
        image.vote_average === best.vote_average &&
        (image.vote_count ?? 0) > (best.vote_count ?? 0)
      )
    ) {
      return image
    }

    return best
  }, undefined)
}
