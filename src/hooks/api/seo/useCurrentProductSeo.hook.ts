import {
	type CurrentProductSeoQuery,
	type CurrentProductSeoQueryVariables,
	CurrentProductSeoDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentProductSeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentProductSeoQuery,
		CurrentProductSeoQueryVariables
	>({
		query: CurrentProductSeoDocument,
		variables: { slug },
	})

	return {
		seo: data.product?.seo,
		images: data.product?.images.nodes || [],
	}
}
