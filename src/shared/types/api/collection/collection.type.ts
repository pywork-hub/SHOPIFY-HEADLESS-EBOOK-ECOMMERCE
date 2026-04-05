import type { TypeCurrentBlogArticle } from '../../metaobjects/blog/article/article.type'

export type TypeCollection = NonNullable<
	NonNullable<
		NonNullable<
			NonNullable<TypeCurrentBlogArticle['collections']>['references']
		>['nodes'][0]['collections']
	>['references']
>['nodes'][0]
