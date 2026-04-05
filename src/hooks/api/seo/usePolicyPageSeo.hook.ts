import {
	type PolicyPageSeoQuery,
	type PolicyPageSeoQueryVariables,
	PolicyPageSeoDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const usePolicyPageSeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		PolicyPageSeoQuery,
		PolicyPageSeoQueryVariables
	>({
		query: PolicyPageSeoDocument,
		variables: {
			slug,
		},
	})

	return {
		seo: data.page?.seo,
	}
}
