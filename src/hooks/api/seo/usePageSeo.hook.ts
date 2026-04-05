import {
	type PageSeoQuery,
	type PageSeoQueryVariables,
	PageSeoDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const usePageSeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		PageSeoQuery,
		PageSeoQueryVariables
	>({
		query: PageSeoDocument,
		variables: {
			slug,
		},
	})

	return {
		seo: data.page?.seo?.reference,
		priority: data.page?.priority?.value,
	}
}
