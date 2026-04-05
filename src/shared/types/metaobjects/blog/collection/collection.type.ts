import type { ArticleFragment } from '@/__generated__/shopify/shopify'
import type { TypeValue } from '../../common/common.type'

export type TypeBlogCollection = {
	handle: string
	name: TypeValue
	articles?: {
		references?: {
			nodes: ArticleFragment[]
		}
	}
}
