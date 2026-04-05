import NotFoundPage from '@/app/not-found'
import { getAlternates, INDEX_PAGE } from '@/base/global/global.base'
import BlogExplore from '@/components/screens/blog/explore/BlogExplore'
import { useBlogPage } from '@/hooks/api/page/useBlogPage.hook'
import { useBlogPageSeo } from '@/hooks/api/seo/useBlogPageSeo.hook'

export async function generateMetadata() {
	const { seo } = await useBlogPageSeo()

	return {
		...INDEX_PAGE,
		...(seo && {
			title: seo.title?.value,
			description: seo.description?.value,
		}),
		...getAlternates(`blog`),
	}
}

export default async function BlogPage() {
	const { page } = await useBlogPage()

	if (!page.blog) return <NotFoundPage />

	return <BlogExplore page={page} />
}
