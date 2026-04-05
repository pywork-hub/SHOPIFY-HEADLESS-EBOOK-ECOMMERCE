import {
	type ContentFragment,
	CurrentCollectionDocument,
	type CurrentCollectionQuery,
	type CurrentCollectionQueryVariables,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentCollection = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentCollectionQuery,
		CurrentCollectionQueryVariables
	>({
		query: CurrentCollectionDocument,
		variables: {
			slug,
			take: 12,
		},
	})

	if (!data.collection) {
		return {
			collection: null,
		}
	}

	const { content, ...collection } = data.collection

	return {
		collection,
		content: content?.reference as ContentFragment,
	}
}
