import NotFoundPage from '@/app/not-found'
import { BRAND_NAME, NO_INDEX_PAGE } from '@/base/global/global.base'
import Search from '@/components/screens/search/Search'
import { useCurrentSearch } from '@/hooks/api/search/useCurrentSearch.hook'
import type { ISearchParams } from '@/shared/interfaces/common/param/param.interface'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: `Search Page | ${BRAND_NAME}`,
	...NO_INDEX_PAGE,
}

export default async function SearchPage({ searchParams }: ISearchParams) {
	const { query } = await searchParams

	if (!query) return <NotFoundPage />

	const { catalog } = await useCurrentSearch({ query })

	return <Search catalog={catalog} query={query} />
}
