import type { IImage } from '@/shared/interfaces/components/common/image/image.interface'
import type { FC } from 'react'
import styles from './Image.module.scss'

const Image: FC<IImage> = ({ sources, ...rest }) => {
	 if (sources && sources.length > 0) {
    return (
      <picture className={styles.picture}>
        {sources.map((source, index) => (
          <source key={index} srcSet={source.srcSet} media={source.media} />
        ))}
        <img {...rest} />
      </picture>
    )
  }

  return <img {...rest} />
}

export default Image
