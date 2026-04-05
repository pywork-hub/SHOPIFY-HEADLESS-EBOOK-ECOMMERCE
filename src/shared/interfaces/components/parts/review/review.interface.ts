import type { ReviewFragment } from '@/__generated__/shopify/shopify'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IReview extends IClassName {
	review: ReviewFragment
}
