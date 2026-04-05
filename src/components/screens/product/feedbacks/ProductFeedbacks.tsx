'use client'

import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import Feedback from '@/components/parts/feedback/Feedback'
import { useMoreFeedbacks } from '@/hooks/api/feedback/useMoreFeedbacks.hook'
import type { IProductFeedbacks } from '@/shared/interfaces/components/screens/product/product.interface'
import type { FC } from 'react'
import styles from './ProductFeedbacks.module.scss'

const ProductFeedbacks: FC<IProductFeedbacks> = ({
	judgemeId,
	initialFeedbacks,
	feedbacksCount,
	className,
}) => {
	const { feedbacks, isLoading, getMore } = useMoreFeedbacks({
		judgemeId,
		initialFeedbacks,
		feedbacksCount,
	})

	return (
		<section id="reviews" className={className}>
			<Container className={styles.wrapper}>
				<h4 className={styles.heading}>Tested by Warriors</h4>
				<div className={styles.catalog}>
					<ul className={styles.feedbacks}>
						{feedbacks.map((feedback, index) => (
							<Feedback key={index} className={className} feedback={feedback} />
						))}
					</ul>
					{feedbacks.length < feedbacksCount &&
						(isLoading ? (
							<div className={styles.more}>
								<Loader className={styles.loader} />
							</div>
						) : (
							<button
								className={styles.more}
								onClick={async () => await getMore()}
							>
								More Reviews
							</button>
						))}
				</div>
			</Container>
		</section>
	)
}

export default ProductFeedbacks
