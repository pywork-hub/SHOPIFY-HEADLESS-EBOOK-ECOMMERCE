import {
	type PageQuery,
	type PageQueryVariables,
	PageDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const usePage = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<PageQuery, PageQueryVariables>({
		query: PageDocument,
		variables: {
			slug,
		},
	})

	return {
		page: data.page,
	}
}
