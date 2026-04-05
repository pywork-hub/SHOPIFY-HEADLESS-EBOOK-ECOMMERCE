import {
	PolicyPageDocument,
	type PolicyPageQuery,
	type PolicyPageQueryVariables,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const usePolicyPage = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		PolicyPageQuery,
		PolicyPageQueryVariables
	>({
		query: PolicyPageDocument,
		variables: {
			slug,
		},
	})

	return {
		page: data.page,
	}
}
