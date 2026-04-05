import {
	CurrentProductDocument,
	type CurrentProductQuery,
	type CurrentProductQueryVariables
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentProduct = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentProductQuery,
		CurrentProductQueryVariables
	>({
		query: CurrentProductDocument,
		variables: { slug },
	})

	if (!data.product) {
		return {
			product: null,
		}
	}

	const { body, ...product } = data.product

	return {
		product,
		body,
	}
}
