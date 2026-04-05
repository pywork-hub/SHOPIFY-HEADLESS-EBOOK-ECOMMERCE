import NotFoundPage from '@/app/not-found'
import { getAlternates, INDEX_PAGE } from '@/base/global/global.base'
import BlogArticle from '@/components/screens/blog/article/BlogArticle'
import { useCurrentBlogArticle } from '@/hooks/api/blog/article/useCurrentBlogArticle.hook'
import { useCurrentBlogArticleSeo } from '@/hooks/api/seo/useCurrentBlogArticleSeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'
import type { TypeCurrentBlogArticle } from '@/shared/types/metaobjects/blog/article/article.type'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return

	const { seo } = await useCurrentBlogArticleSeo({ slug })

	return {
		...INDEX_PAGE,
		...(seo && {
			title: seo.title?.value,
			description: seo.description?.value,
		}),
		...getAlternates(`blog/article/${slug}`),
	}
}

export default async function BlogArticlePage({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { article } = await useCurrentBlogArticle({ slug })

	if (!article) return <NotFoundPage />

	return <BlogArticle article={article as TypeCurrentBlogArticle} />
}
