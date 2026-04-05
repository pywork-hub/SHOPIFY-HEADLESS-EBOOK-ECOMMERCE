import {
	type HomePageSeoQuery,
	type HomePageSeoQueryVariables,
	HomePageSeoDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'

export const useHomePageSeo = async () => {
	const { data } = await apolloClient.query<
		HomePageSeoQuery,
		HomePageSeoQueryVariables
	>({
		query: HomePageSeoDocument,
	})

	return {
		seo: data.home?.seo?.reference,
	}
}
