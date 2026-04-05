import {
	type BlogPageQuery,
	type BlogPageQueryVariables,
	BlogPageDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'

export const useBlogPage = async () => {
	const { data } = await apolloClient.query<
		BlogPageQuery,
		BlogPageQueryVariables
	>({
		query: BlogPageDocument,
		variables: {
			take: 12,
			sort: 'updated_at',
		},
	})

	return {
		page: data,
	}
}
