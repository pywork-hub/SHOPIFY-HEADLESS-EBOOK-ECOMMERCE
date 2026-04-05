import NotFoundPage from '@/app/not-found'
import { NO_INDEX_PAGE, WEBSITE_URL } from '@/base/global/global.base'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
	title: '',
	...NO_INDEX_PAGE,
}

export default async function StoresPage({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	redirect(`${WEBSITE_URL}/product/${slug}`)
}
