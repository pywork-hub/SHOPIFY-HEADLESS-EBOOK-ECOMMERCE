import type { ArticleFragment } from '@/__generated__/shopify/shopify'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'
import type { TypePagination } from '@/shared/types/api/pagination/pagination.type'

export interface IBlogArticlesHook {
	initialArticles: ArticleFragment[]
	pageInfo: TypePagination
}

export interface IBlogCategoryArticlesHook extends ISlug {
	initialArticles: ArticleFragment[]
	pageInfo: TypePagination
}

export interface IBlogTagArticlesHook extends ISlug {
	initialArticles: ArticleFragment[]
	pageInfo: TypePagination
}
