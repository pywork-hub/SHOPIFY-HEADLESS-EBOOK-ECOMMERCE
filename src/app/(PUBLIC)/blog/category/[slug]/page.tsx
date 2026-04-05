import NotFoundPage from '@/app/not-found'
import { getAlternates, INDEX_PAGE } from '@/base/global/global.base'
import BlogCategory from '@/components/screens/blog/category/BlogCategory'
import { useCurrentBlogCategory } from '@/hooks/api/blog/category/useCurrentBlogCategory.hook'
import { useCurrentBlogCategorySeo } from '@/hooks/api/seo/useCurrentBlogCategorySeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return

	const { seo } = await useCurrentBlogCategorySeo({ slug })

	return {
		...INDEX_PAGE,
		...(seo && {
			title: seo.title?.value,
			description: seo.description?.value,
		}),
		...getAlternates(`blog/category/${slug}`),
	}
}

export default async function BlogCategoryPage({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { category } = await useCurrentBlogCategory({ slug })

	if (!category) return <NotFoundPage />

	return <BlogCategory slug={slug} category={category} />
}
