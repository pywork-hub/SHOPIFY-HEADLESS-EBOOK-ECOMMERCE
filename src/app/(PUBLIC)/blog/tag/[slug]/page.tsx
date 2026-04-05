import NotFoundPage from '@/app/not-found'
import { getAlternates, INDEX_PAGE } from '@/base/global/global.base'
import BlogTag from '@/components/screens/blog/tag/BlogTag'
import { useCurrentBlogTag } from '@/hooks/api/blog/tag/useCurrentBlogTag.hook'
import { useCurrentBlogTagSeo } from '@/hooks/api/seo/useCurrentBlogTagSeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return

	const { seo } = await useCurrentBlogTagSeo({ slug })

	return {
		...INDEX_PAGE,
		...(seo && {
			title: seo.title?.value,
			description: seo.description?.value,
		}),
		...getAlternates(`blog/tag/${slug}`),
	}
}

export default async function BlogTagPage({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { tag } = await useCurrentBlogTag({ slug })

	if (!tag) return <NotFoundPage />

	return <BlogTag slug={slug} tag={tag} />
}
