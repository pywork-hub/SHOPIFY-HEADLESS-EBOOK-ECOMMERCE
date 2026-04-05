import type { ArticleFragment } from '@/__generated__/shopify/shopify'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IArticle extends IClassName {
	article: ArticleFragment
}
