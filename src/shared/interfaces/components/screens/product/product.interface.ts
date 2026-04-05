import type { CurrentProductQuery } from '@/__generated__/shopify/shopify'
import type { ICurrentProduct } from '@/shared/interfaces/api/product/product.interface'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { TypeFeedback } from '@/shared/types/api/feedback/feedback.type'

export interface IProductFeedbacks extends IClassName {
	judgemeId: number
	initialFeedbacks: TypeFeedback[]
	feedbacksCount: number
}

export interface IProduct extends ICurrentProduct, IProductFeedbacks {
	body: NonNullable<CurrentProductQuery['product']>['body']
}
