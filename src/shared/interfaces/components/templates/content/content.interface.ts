import type { ContentFragment } from '@/__generated__/shopify/shopify'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IContent extends IClassName {
	content: ContentFragment
}
