import {
	type CurrentCollectionSeoQuery,
	type CurrentCollectionSeoQueryVariables,
	CurrentCollectionSeoDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentCollectionSeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentCollectionSeoQuery,
		CurrentCollectionSeoQueryVariables
	>({
		query: CurrentCollectionSeoDocument,
		variables: { slug },
	})

	return {
		seo: data.collection?.seo,
		image: data.collection?.image,
	}
}
