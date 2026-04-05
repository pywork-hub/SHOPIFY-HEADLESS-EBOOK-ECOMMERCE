import {
	type AmazonReviewRedirectQuery,
	type AmazonReviewRedirectQueryVariables,
	AmazonReviewRedirectDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useAmazonReviewRedirect = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		AmazonReviewRedirectQuery,
		AmazonReviewRedirectQueryVariables
	>({
		query: AmazonReviewRedirectDocument,
		variables: { slug },
	})

	return {
		asin: data?.redirect?.asin?.value,
	}
}
