import type { ImageFragment } from '@/__generated__/shopify/shopify'
import File from '@/components/common/file/File'
import type { IReview } from '@/shared/interfaces/components/parts/review/review.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Review.module.scss'

const Review: FC<IReview> = ({ className, review }) => {
	return (
		<li className={formatClassName([styles.review, className])}>
			<div className={styles.media}>
				{review.file?.reference && (
					<File
						file={review.file.reference}
						attributes={
							(review.file.reference as ImageFragment).image
								? {
										width: 700,
										height: 700,
										alt:
											(review.file.reference as ImageFragment).image?.altText ||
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
			</div>
		</li>
	)
}

export default Review
