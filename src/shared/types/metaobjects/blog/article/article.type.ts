import type {
	ArticleFragment,
	CurrentBlogArticleQuery,
} from '@/__generated__/shopify/shopify'
import type { TypeFile, TypeValue } from '../../common/common.type'
import type { TypeBlogCategory } from '../category/category.type'
import type { TypeBlogTag } from '../tag/tag.type'

export type TypeCurrentBlogArticle = {
	updatedAt: string
	publishedAt: TypeValue
	heading: TypeValue
	intro?: TypeValue
	content: TypeValue
	banner: {
		reference: TypeFile
	}
	buttons: NonNullable<CurrentBlogArticleQuery['article']>['buttons']
	files: NonNullable<CurrentBlogArticleQuery['article']>['files']
	collections: NonNullable<CurrentBlogArticleQuery['article']>['collections']
	accordions: NonNullable<CurrentBlogArticleQuery['article']>['accordions']
	categories: {
		references?: {
			nodes: TypeBlogCategory[]
		}
	}
	tags: {
		references?: {
			nodes: TypeBlogTag[]
		}
	}
	relatedArticles: {
		references?: {
			nodes: ArticleFragment[]
		}
	}
}
