'use client'

import RatingIcon from '@/components/icons/other/RatingIcon'
import type { IRating } from '@/shared/interfaces/components/elements/rating/rating.interface'
import type { FC } from 'react'

const Rating: FC<IRating> = ({ rating, className }) => {
	return (
		<div className={className}>
			{Array.from({ length: 5 }).map((_, index) => {
				const starValue = index + 1
				let fillPercent = 0

				if (rating >= starValue) {
					fillPercent = 100
				} else if (rating + 1 > starValue) {
					fillPercent = (rating % 1) * 100
				}

				return <RatingIcon key={index} fillPercent={fillPercent} />
			})}
		</div>
	)
}

export default Rating
