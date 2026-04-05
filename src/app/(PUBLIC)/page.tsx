import { getAlternates, INDEX_PAGE } from '@/base/global/global.base'
import Home from '@/components/screens/home/Home'
import { useHomePage } from '@/hooks/api/page/useHomePage.hook'
import { useHomePageSeo } from '@/hooks/api/seo/useHomePageSeo.hook'
import NotFoundPage from '../not-found'
export async function generateMetadata() {
	const { seo } = await useHomePageSeo()

	return {
		...INDEX_PAGE,
		...(seo && {
			title: seo.title?.value,
			description: seo.description?.value,
		}),
		...getAlternates(),
	}
}

export default async function HomePage() {
	const { page } = await useHomePage()

	if (!page) return <NotFoundPage />

	return <Home page={page} />
}
