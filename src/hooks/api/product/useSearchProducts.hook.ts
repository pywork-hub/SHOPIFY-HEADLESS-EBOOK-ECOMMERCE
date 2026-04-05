import {
	ProductSortKeys,
	SearchProductsDocument,
	type SearchProductsQuery,
	type SearchProductsQueryVariables,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { IQuery } from '@/shared/interfaces/common/param/param.interface'

export const useSearchProducts = async ({ query }: IQuery) => {
	const { data } = await apolloClient.query<
		SearchProductsQuery,
		SearchProductsQueryVariables
	>({
		query: SearchProductsDocument,
		variables: {
			take: 250,
			query,
			sort: ProductSortKeys.CreatedAt,
			reverse: true,
		},
	})

	return {
		products: data?.products.nodes || [],
	}
}
