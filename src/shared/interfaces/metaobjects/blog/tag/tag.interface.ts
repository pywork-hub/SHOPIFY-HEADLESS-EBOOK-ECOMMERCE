import type { CurrentBlogTagQuery } from '@/__generated__/shopify/shopify'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export interface ICurrentBlogTag extends ISlug {
	tag: NonNullable<CurrentBlogTagQuery['tag']>
}
