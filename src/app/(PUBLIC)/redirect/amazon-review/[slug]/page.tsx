import NotFoundPage from '@/app/not-found'
import { NO_INDEX_PAGE } from '@/base/global/global.base'
import { useAmazonReviewRedirect } from '@/hooks/api/redirect/useAmazonReviewRedirect.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
	title: '',
	...NO_INDEX_PAGE,
}

export default async function RedirectAmazonReviewPage({
	params,
}: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { asin } = await useAmazonReviewRedirect({
		slug,
	})

	if (!asin) return <NotFoundPage />

	redirect(`https://www.amazon.com/review/create-review?asin=${asin}`)
}
