import { API_BASE } from '@/base/api/api.base'
import type { ICurrentProduct } from '@/shared/interfaces/api/product/product.interface'

export const useFeedbacks = async ({ product }: ICurrentProduct) => {
	const feedbacksCount = Number(product.rates?.value) || 0

	if (!feedbacksCount) {
		return { judgemeId: null, feedbacks: [], feedbacksCount }
	}

	try {
		let response = await fetch(
			API_BASE.JUDGEME.PRODUCT(product.id.split('/').pop() as string)
		)

		if (!response.ok) {
			return { judgemeId: null, feedbacks: [], feedbacksCount }
		}

		const judgeme = await response.json()

		if (!judgeme?.product?.id) {
			return { judgemeId: null, feedbacks: [], feedbacksCount }
		}

		response = await fetch(API_BASE.JUDGEME.REVIEWS(judgeme.product.id, 1))

		if (!response.ok) {
			return { judgemeId: null, feedbacks: [], feedbacksCount }
		}

		const feedbacks = await response.json()

		return {
			judgemeId: judgeme.product.id,
			feedbacks: feedbacks?.reviews || [],
			feedbacksCount,
		}
	} catch (error) {
		return { judgemeId: null, feedbacks: [], feedbacksCount }
	}
}
