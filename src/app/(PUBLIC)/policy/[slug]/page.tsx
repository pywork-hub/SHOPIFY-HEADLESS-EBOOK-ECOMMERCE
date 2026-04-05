import NotFoundPage from '@/app/not-found'
import { NO_INDEX_PAGE } from '@/base/global/global.base'
import Policy from '@/components/screens/policy/Policy'
import { usePolicyPage } from '@/hooks/api/page/usePolicyPage.hook'
import { usePolicyPageSeo } from '@/hooks/api/seo/usePolicyPageSeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return

	const { seo } = await usePolicyPageSeo({ slug })

	return {
		...seo,
		...NO_INDEX_PAGE,
	}
}

export default async function PolicyPage({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { page } = await usePolicyPage({ slug })

	if (!page) return <NotFoundPage />

	return <Policy page={page} />
}
