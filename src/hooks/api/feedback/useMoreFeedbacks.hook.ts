import type { IProductFeedbacks } from '@/shared/interfaces/components/screens/product/product.interface'
import { useCallback, useState } from 'react'

export const useMoreFeedbacks = ({
	initialFeedbacks,
	judgemeId,
}: IProductFeedbacks) => {
	const [feedbacks, setFeedbacks] = useState(initialFeedbacks)
	const [page, setPage] = useState(2)

	const [isLoading, setIsLoading] = useState(false)

	const getMore = useCallback(async () => {
		setIsLoading(true)

		try {
			const response = await fetch(
				`/api/feedbacks?judgemeId=${judgemeId}&page=${page}`
			)

			if (!response.ok) {
				setIsLoading(false)
				return
			}

			const data = await response.json()
			const newReviews = data?.reviews || []

			setFeedbacks((prev) => [...prev, ...newReviews])
			setPage((prev) => prev + 1)
		} finally {
			setIsLoading(false)
		}
	}, [judgemeId, page])

	return { feedbacks, isLoading, getMore }
}
