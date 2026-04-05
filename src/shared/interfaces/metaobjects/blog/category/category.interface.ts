import type { CurrentBlogCategoryQuery } from '@/__generated__/shopify/shopify'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export interface ICurrentBlogCategory extends ISlug {
	category: NonNullable<CurrentBlogCategoryQuery['category']>
}
