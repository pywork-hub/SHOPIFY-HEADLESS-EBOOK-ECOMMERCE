import type { ImageFragment } from '@/__generated__/shopify/shopify'
import { PUBLIC_ROUTE } from '@/base/route/route.base'
import File from '@/components/common/file/File'
import type { ICollection } from '@/shared/interfaces/api/collection/collection.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Collection.module.scss'

const Collection: FC<ICollection> = ({ collection, className }) => {
	return (
		<li className={formatClassName([styles.collection, className])}>
			<Link
				className={styles.link}
				href={PUBLIC_ROUTE.COLLECTION.BY_SLUG(collection.handle)}
			>
				<div className={styles.box}>
					{collection.heading?.value && (
						<h4 className={styles.heading}>{collection.heading.value}</h4>
					)}
					{collection.description?.value && (
						<p className={styles.description}>{collection.description.value}</p>
					)}
				</div>
				{collection.opacity?.value && (
					<div
						className={styles.overlay}
						style={{
							backgroundColor: `rgba(0, 0, 0, ${collection.opacity.value})`,
						}}
					/>
				)}
				{collection.poster?.reference && (
					<File
						file={collection.poster.reference}
						attributes={
							(collection.poster.reference as ImageFragment).image
								? {
										width: 700,
										height: 700,
										alt:
											(collection.poster.reference as ImageFragment).image
												?.altText ||
											collection.heading?.value ||
											'',
										decoding: 'async',
										loading: 'lazy',
								  }
								: {
										muted: true,
										autoPlay: true,
										loop: true,
										playsInline: true,
										preload: 'none',
								  }
						}
					/>
				)}
			</Link>
		</li>
	)
}

export default Collection
