import type { ImageAsset } from '../data/images'
import { imgSrc, imgSrcSet } from '../data/images'

interface Props {
  asset: ImageAsset
  sizes: string
  className?: string
  alt?: string
  priority?: boolean
}

export function Img({ asset, sizes, className = '', alt, priority = false }: Props) {
  return (
    <img
      src={imgSrc(asset)}
      srcSet={imgSrcSet(asset)}
      sizes={sizes}
      width={asset.width}
      height={asset.height}
      alt={alt ?? asset.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  )
}
