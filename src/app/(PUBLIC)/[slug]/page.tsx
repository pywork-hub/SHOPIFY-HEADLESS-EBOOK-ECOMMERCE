import NotFoundPage from '@/app/not-found'
import {
	getAlternates,
	INDEX_PAGE,
	NO_INDEX_PAGE,
} from '@/base/global/global.base'
import PageScreen from '@/components/screens/page/Page'
import { usePage } from '@/hooks/api/page/usePage.hook'
import { usePageSeo } from '@/hooks/api/seo/usePageSeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return

	const { seo, priority } = await usePageSeo({ slug })

	return {
		...(priority !== 'noindex'
			? {
					...INDEX_PAGE,
					...(seo && {
						title: seo.title?.value,
						description: seo.description?.value,
					}),
					...getAlternates(slug),
			  }
			: NO_INDEX_PAGE),
	}
}

export default async function Page({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { page } = await usePage({ slug })

	if (!page) return <NotFoundPage />

	return <PageScreen page={page} />
}
