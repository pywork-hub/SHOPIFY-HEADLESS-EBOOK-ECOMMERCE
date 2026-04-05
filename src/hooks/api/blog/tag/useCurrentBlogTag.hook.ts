import {
	type CurrentBlogTagQuery,
	type CurrentBlogTagQueryVariables,
	CurrentBlogTagDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentBlogTag = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentBlogTagQuery,
		CurrentBlogTagQueryVariables
	>({
		query: CurrentBlogTagDocument,
		variables: {
			slug,
			take: 12,
		},
	})

	return {
		tag: data.tag,
	}
}
